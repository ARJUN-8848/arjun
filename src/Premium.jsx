import { useEffect, useState } from 'react'
import { LinearProgress, Fab, Zoom } from '@mui/material'
import './premium.css'

const BUTTONS = '.btn, .excel-view-btn'
const CARDS = '.feature-box, .portfolio-image, .services-box-style-01'

export default function Premium() {
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const ac = new AbortController(), { signal } = ac
    const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = matchMedia('(pointer: fine)').matches
    const ring = document.querySelector('.fx-ring'), glow = document.querySelector('.fx-glow')

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? (scrollY / max) * 100 : 0)
      // pages that already have a scroll-to-top control keep only theirs
      setShowTop(scrollY > 600 && !document.querySelector('.scroll-progress'))
    }
    addEventListener('scroll', onScroll, { signal, passive: true })

    // click ripple
    document.addEventListener('pointerdown', (e) => {
      if (!motionOK) return
      const r = document.createElement('span')
      r.className = 'fx-ripple'
      r.style.left = `${e.clientX}px`
      r.style.top = `${e.clientY}px`
      document.body.appendChild(r)
      r.addEventListener('animationend', () => r.remove())
    }, { signal })

    // Uses the CSS "translate" and "rotate" properties so the original transform animations are untouched
    const reset = (el) => { el.style.translate = ''; el.style.rotate = '' }
    let button, card
    if (mouse && motionOK) {
      document.addEventListener('pointermove', (e) => {
        ring.style.opacity = glow.style.opacity = 1
        ring.style.left = glow.style.left = `${e.clientX}px`
        ring.style.top = glow.style.top = `${e.clientY}px`
        ring.classList.toggle('is-active', !!e.target.closest('a, button'))

        const b = e.target.closest(BUTTONS)
        if (button && button !== b) reset(button)
        button = b
        if (b) { // magnetic pull
          const x = b.getBoundingClientRect()
          b.style.translate = `${(e.clientX - x.left - x.width / 2) * 0.15}px ${(e.clientY - x.top - x.height / 2) * 0.25}px`
        }

        const c = e.target.closest(CARDS)
        if (card && card !== c) { reset(card); card.classList.remove('fx-card') }
        card = c
        if (c) { // 3D tilt with a light that follows the cursor
          const x = c.getBoundingClientRect()
          const px = (e.clientX - x.left) / x.width, py = (e.clientY - x.top) / x.height
          c.classList.add('fx-card')
          c.style.setProperty('--px', `${px * 100}%`)
          c.style.setProperty('--py', `${py * 100}%`)
          c.style.rotate = `${0.5 - py} ${px - 0.5} 0 7deg`
        }
      }, { signal })
    }
    return () => ac.abort()
  }, [])

  return (
    <>
      <LinearProgress className="fx-bar" variant="determinate" value={progress} />
      <div className="fx-glow" />
      <div className="fx-ring" />
      <Zoom in={showTop}>
        <Fab className="fx-top" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑</Fab>
      </Zoom>
    </>
  )
}
