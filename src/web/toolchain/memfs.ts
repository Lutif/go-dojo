// In-memory file system with the Node-style callback API that Go's js/wasm port
// (wasm_exec.js) expects at globalThis.fs.

const S_IFMT = 0o170000
const S_IFDIR = 0o040000
const S_IFREG = 0o100000
const S_IFLNK = 0o120000
const S_IFIFO = 0o010000
const PIPE_CAPACITY = 65536 // like Linux: writers block while the pipe is full

const O = { O_RDONLY: 0, O_WRONLY: 1, O_RDWR: 2, O_CREAT: 0o100, O_EXCL: 0o200, O_TRUNC: 0o1000, O_APPEND: 0o2000, O_DIRECTORY: 0o200000 }

interface Inode {
  ino: number
  mode: number
  mtimeMs: number
  data: Uint8Array
  size: number
  children: Map<string, Inode>
  target: string
}

/** An os.Pipe. Reads and writes that cannot proceed wait in `blocked`. */
interface Pipe {
  chunks: Uint8Array[]
  buffered: number
  readers: number
  writers: number
  blocked: (() => void)[]
}

interface OpenFile {
  node: Inode
  pipe?: Pipe
  pos: number
  flags: number
}

type Callback = (err: Error | null, value?: unknown) => void

function fail(code: string): never {
  throw Object.assign(new Error(code), { code })
}

export class MemFS {
  readonly constants = O
  cwd = '/'
  onOutput: (chunk: Uint8Array) => void = () => {}

  private nextIno = 1
  private nextFd = 3
  private root = this.inode(S_IFDIR | 0o755)
  private open_ = new Map<number, OpenFile>()
  private pipes = new Map<string, Pipe>()

  private inode(mode: number): Inode {
    return { ino: this.nextIno++, mode, mtimeMs: Date.now(), data: new Uint8Array(0), size: 0, children: new Map(), target: '' }
  }

  // --- Synchronous helpers for the host ---

  mkdirAll(path: string): void {
    let node = this.root
    for (const part of path.split('/').filter(Boolean)) {
      let next = node.children.get(part)
      if (!next) node.children.set(part, (next = this.inode(S_IFDIR | 0o755)))
      node = next
    }
  }

  /** Stores `data` without copying it. */
  put(path: string, data: Uint8Array | string): void {
    const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data
    this.mkdirAll(path.slice(0, path.lastIndexOf('/')))
    const { parent, name } = this.locate(path)
    const node = this.inode(S_IFREG | 0o644)
    node.data = bytes
    node.size = bytes.length
    parent.children.set(name, node)
  }

  get(path: string): Uint8Array {
    const node = this.lookup(path)
    return node.data.subarray(0, node.size)
  }

  // --- Path resolution ---

  private abs(path: string): string[] {
    const out: string[] = []
    for (const part of (path.startsWith('/') ? path : `${this.cwd}/${path}`).split('/')) {
      if (part === '..') out.pop()
      else if (part && part !== '.') out.push(part)
    }
    return out
  }

  private walk(parts: string[], followLast: boolean, depth = 0): Inode {
    if (depth > 40) fail('ELOOP')
    let node = this.root
    for (let i = 0; i < parts.length; i++) {
      if ((node.mode & S_IFMT) !== S_IFDIR) fail('ENOTDIR')
      const next = node.children.get(parts[i])
      if (!next) fail('ENOENT')
      if ((next.mode & S_IFMT) === S_IFLNK && (followLast || i < parts.length - 1)) {
        const base = '/' + parts.slice(0, i).join('/')
        const target = next.target.startsWith('/') ? next.target : `${base}/${next.target}`
        return this.walk([...this.abs(target), ...parts.slice(i + 1)], followLast, depth + 1)
      }
      node = next
    }
    return node
  }

  private lookup(path: string, follow = true): Inode {
    return this.walk(this.abs(path), follow)
  }

  private locate(path: string): { parent: Inode; name: string } {
    const parts = this.abs(path)
    const name = parts.pop()
    if (!name) fail('EINVAL')
    const parent = this.walk(parts, true)
    if ((parent.mode & S_IFMT) !== S_IFDIR) fail('ENOTDIR')
    return { parent, name }
  }

  private file(fd: number): OpenFile {
    return this.open_.get(fd) ?? fail('EBADF')
  }

  private resize(node: Inode, size: number): void {
    if (size > node.data.length) {
      const grown = new Uint8Array(Math.max(size, node.data.length * 2, 4096))
      grown.set(node.data.subarray(0, node.size))
      node.data = grown
    } else if (size < node.size) {
      node.data.fill(0, size, node.size)
    }
    node.size = size
    node.mtimeMs = Date.now()
  }

  private statOf(node: Inode) {
    const isDir = (node.mode & S_IFMT) === S_IFDIR
    return {
      dev: 1, ino: node.ino, mode: node.mode, nlink: 1, uid: 0, gid: 0, rdev: 0,
      size: node.size, blksize: 4096, blocks: Math.ceil(node.size / 512),
      atimeMs: node.mtimeMs, mtimeMs: node.mtimeMs, ctimeMs: node.mtimeMs,
      isDirectory: () => isDir
    }
  }

  chdir(path: string): void {
    if ((this.lookup(path).mode & S_IFMT) !== S_IFDIR) fail('ENOTDIR')
    this.cwd = '/' + this.abs(path).join('/')
  }

  // --- Pipes ---

  /** The first open of a /dev/pipe/ path makes the read end, the second the write end. */
  private openPipe(path: string, flags: number): number {
    const pipe = this.pipes.get(path) ?? { chunks: [], buffered: 0, readers: 0, writers: 0, blocked: [] }
    if ((flags & 3) === O.O_RDONLY) {
      pipe.readers++
      this.pipes.set(path, pipe)
    } else {
      pipe.writers++
      this.pipes.delete(path)
    }
    const fd = this.nextFd++
    this.open_.set(fd, { node: this.inode(S_IFIFO | 0o600), pipe, pos: 0, flags })
    return fd
  }

  private wakePipe(pipe: Pipe): void {
    for (const retry of pipe.blocked.splice(0)) queueMicrotask(retry)
  }

  private readPipe(fd: number, pipe: Pipe, out: Uint8Array, cb: Callback): void {
    if (!this.open_.has(fd)) return cb(Object.assign(new Error('EBADF'), { code: 'EBADF' }))
    if (pipe.buffered === 0 && pipe.writers > 0 && out.length > 0) {
      pipe.blocked.push(() => this.readPipe(fd, pipe, out, cb))
      return
    }
    let n = 0
    while (n < out.length && pipe.chunks.length > 0) {
      const part = pipe.chunks[0].subarray(0, out.length - n)
      out.set(part, n)
      n += part.length
      if (part.length === pipe.chunks[0].length) pipe.chunks.shift()
      else pipe.chunks[0] = pipe.chunks[0].subarray(part.length)
    }
    pipe.buffered -= n
    this.wakePipe(pipe)
    cb(null, n)
  }

  private writePipe(fd: number, pipe: Pipe, data: Uint8Array, cb: Callback): void {
    const code = !this.open_.has(fd) ? 'EBADF' : pipe.readers === 0 ? 'EPIPE' : ''
    if (code) return cb(Object.assign(new Error(code), { code }))
    const room = PIPE_CAPACITY - pipe.buffered
    if (room <= 0 && data.length > 0) {
      pipe.blocked.push(() => this.writePipe(fd, pipe, data, cb))
      return
    }
    // A short write is fine: Go's syscall layer reports it and os.File writes the rest.
    const part = data.slice(0, room)
    pipe.chunks.push(part)
    pipe.buffered += part.length
    this.wakePipe(pipe)
    cb(null, part.length)
  }

  // --- Node fs API ---

  private run(cb: Callback, op: () => unknown): void {
    let value: unknown
    try {
      value = op()
    } catch (err) {
      cb(err as Error)
      return
    }
    cb(null, value)
  }

  writeSync(fd: number, buf: Uint8Array): number {
    if (fd !== 1 && fd !== 2) fail('EBADF')
    this.onOutput(buf.slice())
    return buf.length
  }

  write(fd: number, buf: Uint8Array, offset: number, length: number, position: number | null, cb: Callback): void {
    const pipe = this.open_.get(fd)?.pipe
    if (pipe) return this.writePipe(fd, pipe, buf.subarray(offset, offset + length), cb)
    this.run(cb, () => {
      const chunk = buf.subarray(offset, offset + length)
      if (fd === 1 || fd === 2) return this.writeSync(fd, chunk)
      const f = this.file(fd)
      if ((f.flags & 3) === O.O_RDONLY) fail('EBADF')
      const at = position ?? (f.flags & O.O_APPEND ? f.node.size : f.pos)
      if (at + length > f.node.size) this.resize(f.node, at + length)
      f.node.data.set(chunk, at)
      f.node.mtimeMs = Date.now()
      if (position === null) f.pos = at + length
      return length
    })
  }

  read(fd: number, buf: Uint8Array, offset: number, length: number, position: number | null, cb: Callback): void {
    const pipe = this.open_.get(fd)?.pipe
    if (pipe) return this.readPipe(fd, pipe, buf.subarray(offset, offset + length), cb)
    this.run(cb, () => {
      if (fd === 0) return 0
      const f = this.file(fd)
      if ((f.node.mode & S_IFMT) === S_IFDIR) fail('EISDIR')
      if ((f.flags & 3) === O.O_WRONLY) fail('EBADF')
      const at = position ?? f.pos
      const n = Math.max(0, Math.min(length, f.node.size - at))
      buf.set(f.node.data.subarray(at, at + n), offset)
      if (position === null) f.pos = at + n
      return n
    })
  }

  open(path: string, flags: number, mode: number, cb: Callback): void {
    this.run(cb, () => {
      if (path.startsWith('/dev/pipe/')) return this.openPipe(path, flags)
      let node: Inode
      try {
        node = this.lookup(path)
        if (flags & O.O_CREAT && flags & O.O_EXCL) fail('EEXIST')
      } catch (err) {
        if ((err as { code?: string }).code !== 'ENOENT' || !(flags & O.O_CREAT)) throw err
        const { parent, name } = this.locate(path)
        node = this.inode(S_IFREG | (mode & 0o777 & ~0o022))
        parent.children.set(name, node)
      }
      const isDir = (node.mode & S_IFMT) === S_IFDIR
      if (isDir && (flags & 3) !== O.O_RDONLY) fail('EISDIR')
      if (!isDir && flags & O.O_DIRECTORY) fail('ENOTDIR')
      if (flags & O.O_TRUNC && !isDir) {
        node.data = new Uint8Array(0)
        this.resize(node, 0)
      }
      const fd = this.nextFd++
      this.open_.set(fd, { node, pos: 0, flags })
      return fd
    })
  }

  close(fd: number, cb: Callback): void {
    this.run(cb, () => {
      if (fd <= 2) return
      const { pipe, flags } = this.file(fd)
      this.open_.delete(fd)
      if (!pipe) return
      if ((flags & 3) === O.O_RDONLY) pipe.readers--
      else pipe.writers--
      this.wakePipe(pipe)
    })
  }

  fstat(fd: number, cb: Callback): void {
    this.run(cb, () => this.statOf(fd <= 2 ? this.inode(0o020666) : this.file(fd).node))
  }

  stat(path: string, cb: Callback): void { this.run(cb, () => this.statOf(this.lookup(path))) }
  lstat(path: string, cb: Callback): void { this.run(cb, () => this.statOf(this.lookup(path, false))) }

  readdir(path: string, cb: Callback): void {
    this.run(cb, () => {
      const node = this.lookup(path)
      if ((node.mode & S_IFMT) !== S_IFDIR) fail('ENOTDIR')
      return [...node.children.keys()]
    })
  }

  mkdir(path: string, perm: number, cb: Callback): void {
    this.run(cb, () => {
      const { parent, name } = this.locate(path)
      if (parent.children.has(name)) fail('EEXIST')
      parent.children.set(name, this.inode(S_IFDIR | (perm & 0o777 & ~0o022)))
    })
  }

  unlink(path: string, cb: Callback): void {
    this.run(cb, () => {
      const { parent, name } = this.locate(path)
      const node = parent.children.get(name) ?? fail('ENOENT')
      if ((node.mode & S_IFMT) === S_IFDIR) fail('EISDIR')
      parent.children.delete(name)
    })
  }

  rmdir(path: string, cb: Callback): void {
    this.run(cb, () => {
      const { parent, name } = this.locate(path)
      const node = parent.children.get(name) ?? fail('ENOENT')
      if ((node.mode & S_IFMT) !== S_IFDIR) fail('ENOTDIR')
      if (node.children.size) fail('ENOTEMPTY')
      parent.children.delete(name)
    })
  }

  rename(from: string, to: string, cb: Callback): void {
    this.run(cb, () => {
      const src = this.locate(from)
      const dst = this.locate(to)
      const node = src.parent.children.get(src.name) ?? fail('ENOENT')
      const existing = dst.parent.children.get(dst.name)
      if (existing === node) return
      if (existing && (existing.mode & S_IFMT) === S_IFDIR) {
        if ((node.mode & S_IFMT) !== S_IFDIR) fail('EISDIR')
        if (existing.children.size) fail('ENOTEMPTY')
      }
      src.parent.children.delete(src.name)
      dst.parent.children.set(dst.name, node)
    })
  }

  link(from: string, to: string, cb: Callback): void {
    this.run(cb, () => {
      const { parent, name } = this.locate(to)
      if (parent.children.has(name)) fail('EEXIST')
      parent.children.set(name, this.lookup(from, false))
    })
  }

  symlink(target: string, path: string, cb: Callback): void {
    this.run(cb, () => {
      const { parent, name } = this.locate(path)
      if (parent.children.has(name)) fail('EEXIST')
      const node = this.inode(S_IFLNK | 0o777)
      node.target = target
      node.size = target.length
      parent.children.set(name, node)
    })
  }

  readlink(path: string, cb: Callback): void {
    this.run(cb, () => {
      const node = this.lookup(path, false)
      if ((node.mode & S_IFMT) !== S_IFLNK) fail('EINVAL')
      return node.target
    })
  }

  truncate(path: string, length: number, cb: Callback): void { this.run(cb, () => this.resize(this.lookup(path), length)) }
  ftruncate(fd: number, length: number, cb: Callback): void { this.run(cb, () => this.resize(this.file(fd).node, length)) }

  private setMode(node: Inode, mode: number): void { node.mode = (node.mode & S_IFMT) | (mode & 0o7777) }
  chmod(path: string, mode: number, cb: Callback): void { this.run(cb, () => this.setMode(this.lookup(path), mode)) }
  fchmod(fd: number, mode: number, cb: Callback): void { this.run(cb, () => this.setMode(this.file(fd).node, mode)) }

  utimes(path: string, _atime: number, mtime: number, cb: Callback): void {
    this.run(cb, () => { this.lookup(path).mtimeMs = mtime * 1000 })
  }

  fsync(_fd: number, cb: Callback): void { cb(null) }
  chown(_path: string, _uid: number, _gid: number, cb: Callback): void { cb(null) }
  fchown(_fd: number, _uid: number, _gid: number, cb: Callback): void { cb(null) }
  lchown(_path: string, _uid: number, _gid: number, cb: Callback): void { cb(null) }
}
