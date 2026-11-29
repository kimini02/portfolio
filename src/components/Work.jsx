import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { projects } from '../data'
import Art from './Art'
import { Squiggle } from './Bits'
import Wave from './Wave'
import ProjectDetail from './ProjectDetail'
import PlanDetail from './PlanDetail'

const slugInUrl = () => location.hash.match(/^#\/projects\/([\w-]+)$/)?.[1] ?? null

const scatter = [
  { x: 90, y: 60, r: -9 },
  { x: 0, y: 140, r: 7 },
  { x: -90, y: 40, r: -5 },
]

function ProjectCard({ p, i, onOpen }) {
  // the whole card opens the detail view, except the links inside it
  const onCardClick = (e) => { if (!e.target.closest('a, button')) onOpen(p.slug) }
  return (
    <article className="wk-card" onClick={onCardClick}>
      <div className="wk-window" style={{ background: p.color }}>
        <div className="wk-bar"><i /><i /><i /><span>{p.slug}.app</span></div>
        <div className="wk-art">{p.image ? <img src={p.image} alt={p.title} /> : <Art kind={p.visual} />}</div>
      </div>
      <div className="wk-body">
        <div className="wk-top"><span className="wk-no">0{i + 1}</span><span className="wk-tag">{p.tag}</span></div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
        {p.links.length
          ? <div className="wk-links">{p.links.map(([label, href]) => <a className="wk-link" key={href} href={href} target="_blank" rel="noreferrer">{label} <span>↗</span></a>)}</div>
          : <span className="wk-soon hand">{p.status}</span>}
        <button className="btn btn-coral wk-more" onClick={() => onOpen(p.slug)}>자세히 보기 <span aria-hidden="true">→</span></button>
      </div>
    </article>
  )
}

/** Project cards start tossed on a table and settle into a tidy row as you scroll. */
export default function Work() {
  const root = useRef(null)
  const [slug, setSlug] = useState(slugInUrl)

  // the URL carries the open project, so the browser back button closes it and the link can be shared
  useEffect(() => {
    const sync = () => setSlug(slugInUrl())
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])
  const open = (s) => { history.pushState({ project: s }, '', `#/projects/${s}`); setSlug(s) }
  const close = useCallback(() => {
    if (history.state?.project) return history.back()
    history.replaceState(null, '', location.pathname + location.search)
    setSlug(null)
  }, [])
  const current = projects.find((p) => p.slug === slug)

  useGSAP(() => {
    gsap.to('.wk-title .squiggle path', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.wk-title', start: 'top 80%' } })
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1001px)', () => {
      gsap.utils.toArray('.wk-card', root.current).forEach((c, i) => {
        const s = scatter[i % scatter.length]
        gsap.fromTo(c, { x: s.x, y: s.y, rotate: s.r }, {
          x: 0, y: 0, rotate: 0, ease: 'none',
          scrollTrigger: { trigger: '.wk-cards', start: 'top 95%', end: 'top 35%', scrub: 0.6 },
        })
      })
    })
    mm.add('(max-width: 1000px)', () => {
      gsap.utils.toArray('.wk-card', root.current).forEach((c, i) => {
        gsap.from(c, { y: 60, rotate: i % 2 ? 4 : -4, opacity: 0, duration: 1, scrollTrigger: { trigger: c, start: 'top 88%' } })
      })
    })
  }, { scope: root })

  return (
    <section className="work section" id="work" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="sec-head">
          <span className="pill">프로젝트</span>
          <h2 className="h2 wk-title"><span className="hl">프로젝트<Squiggle /></span></h2>
          <p className="hand sec-note">내리면 카드가 정리돼요 ↓</p>
        </div>
        <div className="wk-cards">
          {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} onOpen={open} />)}
        </div>
      </div>
      {current && (current.kind === 'plan' ? <PlanDetail project={current} onClose={close} /> : <ProjectDetail project={current} onClose={close} />)}
    </section>
  )
}
