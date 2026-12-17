// Runs the site's original animation scripts, in order, after React has rendered.
const add = ({ src, code }) =>
  new Promise((done) => {
    const s = document.createElement('script')
    if (src) {
      s.src = src
      s.async = false
      s.onload = s.onerror = done
    } else s.textContent = code
    document.body.appendChild(s)
    if (!src) done()
  })

export default async function loadScripts() {
  if (document.readyState !== 'complete') {
    await new Promise((r) => window.addEventListener('load', r, { once: true }))
  }
  for (const script of JSON.parse(document.getElementById('page-scripts').textContent)) await add(script)
  // These events already fired before the scripts arrived, so fire them again.
  document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true }))
  window.dispatchEvent(new Event('load'))
}
