import { useEffect, useRef, useState } from 'react'
import { gsap, goTo } from '../lib/motion'

const links = [['소개', '#about'], ['프로젝트', '#work'], ['경력·교육', '#journey'], ['역량·도구', '#skills'], ['수상·성과', '#milestones']]

export default function Nav({ ready }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  useEffect(() => { if (ready) gsap.from(ref.current, { y: -80, opacity: 0, duration: 1.1, delay: 0.3 }) }, [ready])
  const go = (e, h) => { e.preventDefault(); setOpen(false); goTo(h) }
  return (
    <header className={`nav ${open ? 'is-open' : ''}`} ref={ref}>
      <nav className="nav-links" aria-label="주요 메뉴">
        {links.map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>)}
      </nav>
      <a href="#contact" className="btn btn-coral nav-cta" onClick={(e) => go(e, '#contact')}>연락하기 <span>✦</span></a>
      <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="메뉴"><i /><i /></button>
      <div className="nav-sheet">
        {links.concat([['연락처', '#contact']]).map(([l, h]) => <a key={h} href={h} onClick={(e) => go(e, h)}>{l}</a>)}
      </div>
    </header>
  )
}
