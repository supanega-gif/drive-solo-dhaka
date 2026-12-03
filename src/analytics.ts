// GoatCounter visit counting. Does nothing until site.goatcounter is set.
import { site } from './config/site'

type GC = { count: (o: { path: string; event?: boolean }) => void }
const gc = () => (window as unknown as { goatcounter?: GC }).goatcounter

/** Counts a page view (path) or, with event = true, a click such as a WhatsApp tap. */
export function count(path: string, event = false) {
  gc()?.count({ path, event })
}

export function startAnalytics() {
  if (!site.goatcounter) return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${site.goatcounter}.goatcounter.com/count`
  s.dataset.goatcounterSettings = '{"no_onload": true}' // we count ourselves, so hash pages count too
  // '#/packages' and '#/safety' are pages; any other hash is a spot on the home page
  const page = () => (location.hash.startsWith('#/') ? location.hash.slice(1) : '/')
  let last = page()
  s.onload = () => count(last)
  document.head.append(s)
  addEventListener('hashchange', () => { if (page() !== last) count((last = page())) })
}
