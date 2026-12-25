import { useEffect, useState } from 'react'
import { githubUrl, skillhubUrl } from './content'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="/" aria-label="crispy-A 首页">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span>crispy-A</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="/#works">Works</a>
          <a className="nav-opt" href="/#practice">
            Practice
          </a>
          <a className="nav-opt" href="/#signals">
            Signals
          </a>
          <a className="nav-github" href={githubUrl} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <p className="section-label section-label-light">05 — Contact</p>
        <h2>
          有想法，
          <br />
          <em>聊聊。</em>
        </h2>
        <p className="footer-lede">
          如果你在做工具、AI 产品或任何需要被认真对待的<span className="nowrap">界面</span>，欢迎来 GitHub 找我。
        </p>
        <div className="footer-links">
          <a className="button button-solid" href={githubUrl} target="_blank" rel="noreferrer">
            GitHub <span className="button-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="button button-ghost" href={skillhubUrl} target="_blank" rel="noreferrer">
            SkillHub <span className="button-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>crispy-A © 2026</span>
          <span>Designed &amp; built by crispy-A</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <div className="footer-a" aria-hidden="true">
        A
      </div>
    </footer>
  )
}
