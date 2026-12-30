// Key-value storage in IndexedDB for progress and workspaces.

const STORE = 'kv'
let dbPromise: Promise<IDBDatabase> | null = null

function open(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open('go-dojo', 1)
      req.onupgradeneeded = () => { req.result.createObjectStore(STORE) }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
    dbPromise.catch(() => { dbPromise = null })
  }
  return dbPromise
}

export async function get<T>(key: string): Promise<T | undefined> {
  const db = await open()
  return new Promise((resolve, reject) => {
    const req = db.transaction(STORE).objectStore(STORE).get(key)
    req.onsuccess = () => resolve(req.result as T | undefined)
    req.onerror = () => reject(req.error)
  })
}

/**
 * Reads, changes and writes one value in a single transaction, so overlapping
 * calls (or a second tab) cannot lose each other's changes. When `change`
 * throws, nothing is written.
 */
export async function update<T>(key: string, change: (current: T | undefined) => T): Promise<T> {
  const db = await open()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    const store = tx.objectStore(STORE)
    let next: T
    let failure: unknown
    const req = store.get(key)
    req.onsuccess = () => {
      try {
        next = change(req.result as T | undefined)
        store.put(next, key)
      } catch (err) {
        failure = err
        tx.abort()
      }
    }
    tx.oncomplete = () => resolve(next)
    tx.onabort = () => reject(failure ?? tx.error)
  })
}
