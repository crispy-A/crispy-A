import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  githubUrl,
  marqueeItems,
  principles,
  projects,
  repoDescriptions,
  repos,
  skillhubUrl,
  skills,
} from './content'
import type { Project } from './content'
import duroIcon from './assets/duro-icon.png'
import modexHero from './assets/modex-hero.png'

function DuroWidget() {
  return (
    <div className="duro-widget">
      <div className="duro-widget-head">
        <img src={duroIcon} alt="" width="30" height="30" />
        <div>
          <strong>Duro</strong>
          <span>LLM balance</span>
        </div>
        <span className="duro-status">● LIVE</span>
      </div>
      <div className="duro-providers">
        <div>
          <span className="duro-dot" />
          <span>DeepSeek</span>
          <span className="duro-amount">¥ ••••</span>
        </div>
        <div>
          <span className="duro-dot" />
          <span>New API</span>
          <span className="duro-amount">¥ ••••</span>
        </div>
        <div>
          <span className="duro-dot warm" />
          <span>OpenRouter</span>
          <span className="duro-amount">¥ ••••</span>
        </div>
        <div>
          <span className="duro-dot" />
          <span>Moonshot</span>
          <span className="duro-amount">¥ ••••</span>
        </div>
      </div>
      <div className="duro-alert">
        <i />
        低余额提醒 · 托盘常驻
      </div>
    </div>
  )
}

function Nav({ scrolled }: { scrolled: boolean }) {
  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="#top" aria-label="crispy-A 首页">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          <span>crispy-A</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#works">Works</a>
          <a className="nav-opt" href="#practice">
            Practice
          </a>
          <a className="nav-opt" href="#signals">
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

function HeroField() {
  return (
    <div className="hero-field" aria-hidden="true">
      <div className="hero-grid" />
      <div className="hero-spot" />
      <div className="ghost-a">A</div>
    </div>
  )
}

function HeroCopy() {
  return (
    <div className="hero-copy reveal">
      <p className="eyebrow">
        <span className="eyebrow-line" />
        Independent developer · since 2024
      </p>
      <h1 className="hero-name">
        crispy<span className="hero-hyphen">-</span>
        <em>A</em>
      </h1>
      <p className="hero-statement">
        把工具做成<em>作品</em>。
      </p>
      <p className="hero-lede">
        设计与开发本地优先的桌面工具、AI 界面与产品系统。
        <span className="nowrap">让软件</span>回到手里，<span className="nowrap">而不是</span>停在浏览器标签页里。
      </p>
      <div className="hero-actions">
        <a className="button button-solid" href="#works">
          查看作品 <span className="button-arrow" aria-hidden="true">↓</span>
        </a>
        <a className="button button-ghost" href={githubUrl} target="_blank" rel="noreferrer">
          GitHub <span className="button-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}

function HeroDeck() {
  return (
    <div className="hero-stage reveal" style={{ '--delay': '140ms' } as CSSProperties}>
      <div className="deck" aria-label="两件作品的窗口预览">
        <figure className="plate plate-duro">
          <div className="window window-duro">
            <div className="window-bar">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="window-title">Duro — balance widget</span>
            </div>
            <div className="duro-ui">
              <DuroWidget />
            </div>
          </div>
        </figure>

        <figure className="plate plate-modex">
          <div className="window">
            <div className="window-bar">
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="window-title">MoDex — 本地优先的 Markdown 工作台</span>
              <span className="window-status">v1.1.0</span>
            </div>
            <img src={modexHero} alt="MoDex 编辑器界面：左侧文件树、中间 Markdown 编辑区、右侧实时预览" />
          </div>
        </figure>
      </div>

      <div className="deck-labels" aria-hidden="true">
        {projects.map((project) => (
          <span key={project.id}>
            <b>{project.index}</b> {project.title}
          </span>
        ))}
      </div>
    </div>
  )
}

function HeroFoot() {
  return (
    <div className="wrap hero-foot">
      <div className="hero-foot-item">
        <span>Repositories</span>
        <strong>10 public</strong>
      </div>
      <div className="hero-foot-item">
        <span>Agent skills</span>
        <strong>03 · 987 downloads</strong>
      </div>
      <div className="hero-foot-item hero-foot-scroll">
        <span className="scroll-line" aria-hidden="true" />
        <span>Scroll</span>
      </div>
    </div>
  )
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.images) {
    return (
      <div className="work-visual">
        <div className="frame frame-primary">
          <img src={project.images.primary} alt={project.images.primaryAlt} />
        </div>
        {project.images.detail && (
          <div className="frame frame-detail">
            <img src={project.images.detail} alt={project.images.detailAlt} />
          </div>
        )}
        <p className="frame-caption">{project.images.caption}</p>
      </div>
    )
  }

  return (
    <div className="work-visual">
      <div className="duro-stage">
        <div className="stage-d" aria-hidden="true">
          D
        </div>
        <DuroWidget />
        <span className="duro-caption">Interface study / data placeholders</span>
      </div>
      <p className="frame-caption">Duro · Windows desktop widget · 2026</p>
    </div>
  )
}

function ProjectExhibit({ project, reverse }: { project: Project; reverse: boolean }) {
  return (
    <article className={`work reveal${reverse ? ' reverse' : ''}`} id={project.id}>
      <div className="work-info">
        <div className="work-number">{project.index}</div>
        <p className="work-kicker">{project.kicker}</p>
        <h3>{project.title}</h3>
        <p className="work-sub">{project.subtitle}</p>
        <p className="work-desc">{project.description}</p>
        <dl className="work-specs">
          {project.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
        <div className="work-links">
          {project.links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
      <ProjectVisual project={project} />
    </article>
  )
}

function Works() {
  return (
    <section className="works" id="works">
      <div className="wrap">
        <header className="section-head reveal">
          <p className="section-label">02 — Selected works</p>
          <h2>
            两件作品，
            <br />
            <em>两种质感。</em>
          </h2>
          <p className="section-intro">
            从桌面编辑器到常驻桌面的小工具。共同点是：都能离线完成一些事，都有清晰的边界，都经得起日常使用。
          </p>
        </header>

        <div className="works-list">
          {projects.map((project, index) => (
            <ProjectExhibit key={project.id} project={project} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Practice() {
  return (
    <section className="practice" id="practice">
      <div className="wrap">
        <header className="practice-head reveal">
          <p className="section-label section-label-light">03 — Practice</p>
          <h2>
            先让它<em>耐用</em>，<br />
            再让它好看。
          </h2>
        </header>

        <div className="principles">
          {principles.map((principle) => (
            <article className="principle reveal" key={principle.index}>
              <span className="principle-number">{principle.index}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>

        <p className="practice-note reveal">
          这三条不是口号，是这些产品里的具体选择：本地存储、快捷键、测试与验收清单。
          <em>先耐用，再好看。</em>
        </p>
      </div>
    </section>
  )
}

function Signals() {
  return (
    <section className="signals" id="signals">
      <div className="wrap">
        <header className="section-head reveal">
          <p className="section-label">04 — Signals</p>
          <h2>
            在公开的地方，
            <br />
            <em>继续做。</em>
          </h2>
          <p className="section-intro">
            代码、技能，以及一些还没做完的想法。数字截至 <span className="nowrap">2026 年 12 月</span>。
          </p>
        </header>

        <div className="ledger">
          <div className="ledger-col reveal">
            <div className="ledger-head">
              <h3>GitHub</h3>
              <span>10 public · 3 selected</span>
            </div>
            {repos.map((repo) => (
              <a className="ledger-row" href={repo.href} target="_blank" rel="noreferrer" key={repo.label}>
                <span>{repo.label}</span>
                <span>{repoDescriptions[repo.label]}</span>
                <span>↗</span>
              </a>
            ))}
          </div>

          <div className="ledger-col reveal" style={{ '--delay': '80ms' } as CSSProperties}>
            <div className="ledger-head">
              <h3>SkillHub</h3>
              <span>03 skills · 987 downloads</span>
            </div>
            {skills.map((skill) => (
              <a className="ledger-row" href={skill.href} target="_blank" rel="noreferrer" key={skill.name}>
                <span>{skill.name}</span>
                <span>{skill.description}</span>
                <span>{skill.downloads} ↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="signals-foot">
          <span>More on the internet</span>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            github.com/crispy-A ↗
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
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

export default function App() {
  const heroRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (items.length === 0) return

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    items.forEach((item) => observer.observe(item))

    // Safety net: if the observer never fired at all, show everything.
    const timer = window.setTimeout(() => {
      if (!document.querySelector('.reveal.is-in')) {
        items.forEach((item) => item.classList.add('is-in'))
      }
    }, 2200)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      hero.style.setProperty('--ry', `${currentX.toFixed(2)}deg`)
      hero.style.setProperty('--rx', `${(-currentY).toFixed(2)}deg`)

      if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      targetX = (x - 0.5) * 7
      targetY = (y - 0.5) * 5
      hero.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
      hero.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
      schedule()
    }

    const onLeave = () => {
      targetX = 0
      targetY = -1.5
      schedule()
    }

    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)

    return () => {
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        跳到主要内容
      </a>
      <div className="grain" aria-hidden="true" />

      <Nav scrolled={scrolled} />

      <main id="main">
        <section className="hero" id="top" ref={heroRef}>
          <HeroField />
          <div className="wrap hero-inner">
            <HeroCopy />
            <HeroDeck />
          </div>
          <HeroFoot />
        </section>

        <Marquee />
        <Works />
        <Practice />
        <Signals />
      </main>

      <Footer />
    </>
  )
}
