import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import loadScripts from './loadScripts.js'
import Premium from './Premium.jsx'

const pages = import.meta.glob('./pages/*.jsx')

pages[`./pages/${window.PAGE}.jsx`]().then(({ default: Page }) => {
  flushSync(() => createRoot(document.getElementById('root')).render(<><Page /><Premium /></>))
  loadScripts()
})
