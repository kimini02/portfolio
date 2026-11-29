import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { lenis } from '../lib/motion'
import { planSections as detailSections, planCaseLabels as caseLabels } from '../data'

function Section({ no, title, children }) {
  return (
    <section className="pd-sec">
      <header className="pd-sec-head"><span className="pd-sec-no">{no}</span><h2>{title}</h2></header>
      {children}
    </section>
  )
}

function Case({ c }) {
  const rows = [[caseLabels[0], c.problem], [caseLabels[1], c.solution], [caseLabels[2], c.result]]
  return (
    <article className="pd-case">
      {c.owner && <span className={`pd-owner ${c.owner === '내 결정' ? 'mine' : ''}`}>{c.owner}</span>}
      <h3>{c.title}</h3>
      {c.numbers && (
        <div className="pd-nums">
          {c.numbers.map(([label, before, after]) => (
            <div key={label}><span>{label}</span><b><i>{before}</i> → <em>{after}</em></b></div>
          ))}
        </div>
      )}
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {c.condition && <p className="pd-cond">{c.condition}</p>}
      {c.link && <a className="wk-link" href={c.link} target="_blank" rel="noreferrer">블로그에서 자세히 보기 <span>↗</span></a>}
    </article>
  )
}

/** One image at a time with prev/next, arrow keys, swipe and full screen. Items are image paths or { src, title, text }. */
function Carousel({ items, label }) {
  const list = items.map((it) => (typeof it === 'string' ? { src: it } : it))
  const [i, setI] = useState(0)
  const root = useRef(null)
  const touch = useRef(null)
  const n = list.length
  const cur = list[i]
  const go = (step) => setI((v) => Math.min(n - 1, Math.max(0, v + step)))

  // load the neighbours ahead of time so flipping feels instant
  useEffect(() => {
    [i - 1, i + 1].forEach((k) => { if (list[k]) new Image().src = list[k].src })
  }, [i])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  const onTouchStart = (e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current[0]
    const dy = e.changedTouches[0].clientY - touch.current[1]
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    touch.current = null
  }
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : root.current.requestFullscreen())

  return (
    <div className="pd-car" ref={root} tabIndex={0} onKeyDown={onKey} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="pd-car-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <img key={cur.src} src={cur.src} alt={cur.title || `${label} ${i + 1}쪽`} />
        <button className="pd-car-btn pd-car-prev" onClick={() => go(-1)} disabled={i === 0} aria-label="이전">←</button>
        <button className="pd-car-btn pd-car-next" onClick={() => go(1)} disabled={i === n - 1} aria-label="다음">→</button>
        <i className="pd-car-progress" style={{ width: `${((i + 1) / n) * 100}%` }} />
      </div>
      <div className="pd-car-bar">
        <span className="pd-car-count" aria-live="polite">{i + 1} <span>/ {n}</span></span>
        {cur.title && <div className="pd-car-cap"><h3>{cur.title}</h3>{cur.text && <p>{cur.text}</p>}</div>}
        {document.fullscreenEnabled && <button className="pd-car-full" onClick={full}>전체 화면</button>}
      </div>
    </div>
  )
}

// a Figma share link becomes an embedded viewer
const figmaEmbed = (url) => (url.includes('/embed') ? url : `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`)

function Figma({ f }) {
  if (f.url) {
    return (
      <figure className="pd-figma">
        <iframe src={figmaEmbed(f.url)} title={f.title} loading="lazy" allowFullScreen />
        <figcaption><h3>{f.title}</h3><p>{f.text}</p></figcaption>
      </figure>
    )
  }
  // only on the local dev server: shows where the Figma file will appear, never in the built site
  if (!import.meta.env.DEV) return null
  return <div className="pd-figma-empty">{f.title} 자리 · data.js의 figma.url에 Figma 공유 링크를 넣으면 여기에 보입니다 (개발 화면에서만 보이는 안내)</div>
}

// each section key in data.js maps to how it is drawn; the order and titles come from detailSections
const parts = {
  slides: (d) => (
    <>
      {d.slidesNote && <p className="pd-note">{d.slidesNote}</p>}
      <Carousel items={d.slides} label={d.slidesTitle || '발표 자료'} />
    </>
  ),
  ui: (d) => <Carousel items={d.ui} label="화면 구현" />,
  background: (d) => (
    <dl className="pd-bg">{d.background.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  ),
  screens: (d) => (
    <>
      <div className="pd-shots">
        {d.screens.map((s) => (
          <figure className="pd-shot" key={s.src}>
            <a href={s.src} target="_blank" rel="noreferrer" aria-label={`${s.title} 크게 보기`}><img src={s.src} alt={s.title} /></a>
            <figcaption><h3>{s.title}</h3><p>{s.text}</p></figcaption>
          </figure>
        ))}
      </div>
      {d.figma && <Figma f={d.figma} />}
    </>
  ),
  architecture: (d) => d.architecture.map((a) => (
    <figure className="pd-fig" key={a.title}>
      <figcaption><h3>{a.title}</h3><p>{a.text}</p></figcaption>
      {a.image && <a className="pd-fig-img" href={a.image} target="_blank" rel="noreferrer" aria-label={`${a.title} 크게 보기`}><img src={a.image} alt={a.title} /></a>}
      {a.flow && <ol className="pd-flow">{a.flow.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ol>}
    </figure>
  )),
  stack: (d) => (
    <>
      {d.stackNote && <p className="pd-note">{d.stackNote}</p>}
      <div className="pd-stack">
        {d.stack.map((g) => (
          <div className="pd-stack-row" key={g.group}>
            <div className="pd-stack-name">{g.group}{g.mine && <span className="pd-mine">담당</span>}</div>
            <div className="chips">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
        ))}
      </div>
    </>
  ),
  work: (d) => (
    <>
      <div className="pd-work">
        {d.work.map((g) => (
          <div key={g.group}>
            <h3>{g.group}</h3>
            <ul>{g.items.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ul>
          </div>
        ))}
      </div>
      {d.workNote && <p className="pd-cond">{d.workNote}</p>}
    </>
  ),
  troubles: (d) => <div className="pd-cases">{d.troubles.map((c) => <Case key={c.title} c={c} />)}</div>,
}

/** 기획 프로젝트용 상세 화면 (minhee-public-portfolio에서 가져옴). Full-screen case study for one project. Sits above the page so closing returns to the same scroll position. */
export default function PlanDetail({ project: p, onClose }) {
  const root = useRef(null)
  const d = p.detail
  const sections = detailSections.filter(([key]) => d[key]?.length)

  useEffect(() => {
    const behind = [document.querySelector('main'), document.querySelector('.nav')]
    const returnTo = document.activeElement
    lenis?.stop()
    behind.forEach((el) => { if (el) el.inert = true })
    root.current.focus({ preventScroll: true })
    // Esc first leaves a full-screen slide view; only a plain Esc closes the detail
    const onKey = (e) => { if (e.key === 'Escape' && !document.fullscreenElement) onClose() }
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('keydown', onKey)
      behind.forEach((el) => { if (el) el.inert = false })
      lenis?.start()
      returnTo?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  return createPortal(
    <div className="pd pd-plan" ref={root} role="dialog" aria-modal="true" aria-label={`${p.title} 상세`} tabIndex={-1} data-lenis-prevent>
      <div className="pd-bar">
        <button className="pd-back" onClick={onClose}><span aria-hidden="true">←</span> 프로젝트 목록</button>
        <span className="pd-bar-title">{p.title}</span>
      </div>

      <div className="pd-wrap">
        <header className="pd-head">
          <span className="pill">{p.tag}</span>
          <h1>{p.title}</h1>
          <p className="pd-sub">{d.subtitle}</p>
          <p className="pd-summary">{d.summary}</p>
          <dl className="pd-meta">{d.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {p.links.length > 0 && (
            <div className="wk-links pd-links">
              {p.links.map(([label, href]) => <a className="wk-link" key={href} href={href} target="_blank" rel="noreferrer">{label} <span>↗</span></a>)}
            </div>
          )}
        </header>

        {sections.map(([key, title], i) => (
          <Section key={key} no={String(i + 1).padStart(2, '0')} title={(key === 'slides' && d.slidesTitle) || title}>{parts[key](d)}</Section>
        ))}
      </div>
    </div>,
    document.body,
  )
}
