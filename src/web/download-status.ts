import type { DownloadProgress } from './toolchain/protocol'

const mb = (bytes: number) => Math.round(bytes / 1e6)

/** Shows a small bar while the Go toolchain downloads, and removes it afterwards. */
export function showDownload({ loaded, total }: DownloadProgress): void {
  let el = document.getElementById('go-download')
  if (loaded >= total) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('div')
    el.id = 'go-download'
    el.setAttribute('role', 'status')
    el.className = 'fixed bottom-3 right-3 z-50 w-64 p-3 rounded-lg border border-go-border bg-go-surface shadow-xl text-xs text-go-text animate-fade-in'
    el.innerHTML =
      '<div></div><progress class="w-full h-1.5 my-1.5 block accent-go-blue" aria-label="Go download"></progress>' +
      '<div class="text-go-muted">Next time this loads from your browser\'s cache.</div>'
    document.body.append(el)
  }
  el.firstElementChild!.textContent = `Downloading Go: ${mb(loaded)} of ${mb(total)} MB`
  const bar = el.querySelector('progress')!
  bar.max = total
  bar.value = loaded
}
