// Single-use worker that runs one compiled test binary. The page terminates it
// when the learner's code never returns.
import { MemFS } from './memfs'
import { runGo } from './gohost'
import type { RunMessage, RunRequest } from './protocol'

const send = (msg: RunMessage) => (self as unknown as Worker).postMessage(msg)

self.onmessage = async ({ data }: MessageEvent<RunRequest>) => {
  try {
    const fs = new MemFS()
    for (const dir of ['/work', '/tmp', '/home/dojo']) fs.mkdirAll(dir)
    for (const f of data.files) fs.put(`/work/${f.name}`, f.content)
    fs.chdir('/work')
    fs.onOutput = (chunk) => send({ type: 'output', chunk })
    const module = await WebAssembly.compile(data.binary)
    send({ type: 'exit', code: await runGo(data.wasmExecUrl, module, data.args, fs) })
  } catch (err) {
    send({ type: 'crash', message: (err as Error).message })
  }
}
