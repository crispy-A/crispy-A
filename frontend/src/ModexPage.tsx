import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Footer, Nav } from './chrome'
import { useReveal } from './useReveal'
import './modex.css'
import icon from './assets/modex/icon.png'
import hero from './assets/modex/hero.webp'
import live from './assets/modex/live.webp'
import edit from './assets/modex/edit.webp'
import split from './assets/modex/split.webp'
import preview from './assets/modex/preview.webp'
import aiDark from './assets/modex/ai-dark.webp'
import dark from './assets/modex/dark.webp'
import workspace from './assets/modex/workspace.webp'
import settingsGeneral from './assets/modex/settings-general.webp'
import settingsAi from './assets/modex/settings-ai.webp'
import settingsCommands from './assets/modex/settings-commands.webp'
import styleMenu from './assets/modex/style-menu.webp'

type ViewId = 'edit' | 'split' | 'preview' | 'live'

type View = {
  id: ViewId
  label: string
  index: string
  shortcut: string
  image: string
  alt: string
  caption: string
  badge?: string
}

const views: View[] = [
  {
    id: 'edit',
    label: '编辑',
    index: 'A',
    shortcut: 'Ctrl+1',
    image: edit,
    alt: 'MoDex 编辑模式：只有 Markdown 源码',
    caption: '只有源码。适合连续写作与键盘操作。',
  },
  {
    id: 'split',
    label: '分栏',
    index: 'B',
    shortcut: 'Ctrl+2',
    image: split,
    alt: 'MoDex 分栏模式：左侧 Markdown 源码，右侧实时预览',
    caption: '左源码、右预览；滚动按比例同步。',
  },
  {
    id: 'preview',
    label: '预览',
    index: 'C',
    shortcut: 'Ctrl+3',
    image: preview,
    alt: 'MoDex 预览模式：纯阅读视图',
    caption: '纯阅读视图；标题锚点、代码块、任务列表与表格。',
  },
  {
    id: 'live',
    label: '实时渲染',
    index: 'D',
    shortcut: 'Ctrl+4',
    image: live,
    alt: 'MoDex 实时渲染模式：光标所在块显示源码，其余块渲染为 HTML',
    caption: '光标所在块是源码，其余块是渲染结果；点击已渲染块回到源码。',
    badge: 'NEW',
  },
]

function ViewSwitcher() {
  const [activeView, setActiveView] = useState<ViewId>('live')
  const view = views.find((item) => item.id === activeView) ?? views[0]

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const offset = event.key === 'ArrowRight' ? 1 : -1
    const next = (index + offset + views.length) % views.length
    setActiveView(views[next].id)
  }

  return (
    <div className="modex-viewer reveal">
      <div className="modex-viewer-bar">
        <div className="modex-tabs" role="tablist" aria-label="MoDex 的四种视图">
          {views.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`modex-tab-${item.id}`}
              aria-selected={item.id === activeView}
              aria-controls="modex-view-panel"
              className={`modex-tab${item.id === activeView ? ' is-active' : ''}`}
              onClick={() => setActiveView(item.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="modex-tab-index">{item.index}</span>
              {item.label}
              {item.badge && <span className="modex-tab-badge">{item.badge}</span>}
            </button>
          ))}
        </div>
        <span className="modex-viewer-shortcut">{view.shortcut}</span>
      </div>

      <div className="modex-viewer-frame">
        <div
          className="modex-viewer-shot"
          id="modex-view-panel"
          role="tabpanel"
          aria-labelledby={`modex-tab-${view.id}`}
        >
          <img src={view.image} alt={view.alt} />
        </div>
      </div>

      <div className="modex-viewer-caption">
        <span>{view.index}</span>
        <p>{view.caption}</p>
      </div>
    </div>
  )
}

const securityRows = [
  ['Render', 'contextIsolation: true；nodeIntegration: false'],
  ['IPC', '仅接受 app://bundle/ 主窗口调用'],
  ['CSP', "script-src 'self'；禁止内联脚本与远程资源"],
  ['Markdown', 'html: false；链接只允许 http/https'],
  ['图片', 'app://file/ 扩展名白名单，≤ 30 MB'],
  ['删除', '只允许文件 / 空文件夹，移入回收站'],
  ['保存', 'sha256 版本比对；外部修改不静默覆盖'],
  ['AI Key', 'safeStorage / DPAPI；只在主进程使用'],
]

const styleNames = ['Codex 极简', 'GitHub', 'Vue', 'Notion', '飞书', 'Tailwind Typography', '报刊衬线']

const releases = [
  {
    version: 'v1.3.0',
    date: '2026-12-17',
    text: '实时渲染模式、预览选区 AI 写回、长文审阅与设置备份。',
    href: 'https://github.com/crispy-A/MoDex/releases/tag/v1.3.0',
  },
  {
    version: 'v1.2.0',
    date: '2026-12-14',
    text: '统一设置页、AI 指令与写回、粘贴图片、空闲自动保存。',
    href: 'https://github.com/crispy-A/MoDex/releases/tag/v1.2.0',
  },
  {
    version: 'v1.1.0',
    date: '2026-11-25',
    text: 'AI 写作助手、7 套预览样式、多文件夹工作区与安装包。',
    href: 'https://github.com/crispy-A/MoDex/releases/tag/v1.1.0',
  },
]

const setupUrl = 'https://github.com/crispy-A/MoDex/releases/download/v1.3.0/MoDex-1.3.0-setup.exe'
const portableUrl = 'https://github.com/crispy-A/MoDex/releases/download/v1.3.0/MoDex-1.3.0-win32-x64-portable.zip'
const repoUrl = 'https://github.com/crispy-A/MoDex'
const releaseUrl = 'https://github.com/crispy-A/MoDex/releases/tag/v1.3.0'

export default function ModexPage() {
  useReveal()

  return (
    <>
      <a className="skip" href="#main">
        跳到主要内容
      </a>
      <div className="grain" aria-hidden="true" />

      <Nav />

      <main id="main" className="modex-page">
        <section className="modex-hero" id="top">
          <div className="modex-hero-bg" aria-hidden="true">
            <div className="modex-hero-grid" />
            <div className="modex-hero-m">M</div>
          </div>

          <div className="wrap modex-hero-inner">
            <div className="modex-hero-copy reveal">
              <p className="modex-crumb">
                <a href="/#works">Works</a>
                <span>/</span>
                <span>001</span>
              </p>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                Windows desktop · v1.3.0
              </p>
              <h1 className="modex-title">MoDex</h1>
              <p className="modex-tagline">本地优先的 Markdown 工作台。</p>
              <p className="modex-desc">
                编辑、预览、文件管理与 AI 写作助手收进一个桌面窗口。离线可用，不需要账号；文档留在磁盘，API Key
                留在系统密钥环。
              </p>
              <div className="modex-actions">
                <a className="button button-solid" href={setupUrl} target="_blank" rel="noreferrer">
                  下载安装包 <span className="button-arrow" aria-hidden="true">↓</span>
                </a>
                <a className="button button-ghost" href={portableUrl} target="_blank" rel="noreferrer">
                  绿色便携版 <span className="button-arrow" aria-hidden="true">↗</span>
                </a>
                <a className="button button-ghost" href={repoUrl} target="_blank" rel="noreferrer">
                  GitHub <span className="button-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="modex-hero-meta">
                v1.3.0 · Windows 10/11 x64 · MIT · 94.8 MB 安装包 / 132.1 MB 便携版
              </p>
            </div>

            <div className="modex-hero-stage reveal" style={{ '--delay': '140ms' } as CSSProperties}>
              <div className="modex-icon">
                <img src={icon} alt="" width="72" height="72" />
              </div>
              <figure className="modex-hero-shot">
                <div className="modex-window-bar">
                  <span className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="window-title">MoDex — 1.3.0</span>
                </div>
                <img src={hero} alt="MoDex 1.3.0 主界面：文件树、Markdown 编辑器与预览" />
              </figure>
              <figure className="modex-hero-float">
                <img src={live} alt="MoDex 实时渲染视图" />
                <figcaption>
                  <span>NEW</span> 实时渲染
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="wrap modex-facts reveal">
            <div className="modex-fact">
              <span>Latest</span>
              <strong>v1.3.0</strong>
            </div>
            <div className="modex-fact">
              <span>Unit tests</span>
              <strong>283</strong>
            </div>
            <div className="modex-fact">
              <span>E2E checks</span>
              <strong>239</strong>
            </div>
            <div className="modex-fact">
              <span>Preview styles</span>
              <strong>07</strong>
            </div>
            <div className="modex-fact">
              <span>License</span>
              <strong>MIT</strong>
            </div>
          </div>
        </section>

        <section className="modex-band" id="views">
          <div className="wrap">
            <header className="modex-head reveal">
              <p className="section-label">01 — Four views</p>
              <h2>
                同一条 Markdown，
                <br />
                <em>四种看法。</em>
              </h2>
              <p className="modex-intro">
                编辑、分栏、预览是熟悉的三种；v1.3 新增「实时渲染」——在编辑区原地把块渲染成 HTML。光标所在的块显示源码，离开后自动渲染；保存、版本哈希和 AI 写回都只针对源码。
              </p>
            </header>

            <ViewSwitcher />
          </div>
        </section>

        <section className="modex-band modex-band--paper-2" id="ai">
          <div className="wrap modex-split">
            <div className="modex-copy reveal">
              <p className="section-label">02 — AI, with a review step</p>
              <h2>
                AI 可以改稿，
                <br />
                <em>决定权在你。</em>
              </h2>
              <p className="modex-intro">
                内置 11 条写作指令，也支持自定义。每条指令独立声明「附带什么」与「写到哪里」：润色选区、续写并追加到文末、整理为表格后替换选区……写回类指令先在编辑区进入审阅态。
              </p>
              <ul className="modex-checklist">
                <li>
                  <span>01</span>
                  <div>
                    <strong>行级 diff</strong>
                    <p>删除行红底、新增行绿底，逐块勾选；保留 / 撤销 / 重新生成。</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>一次撤销</strong>
                    <p>保留后一次写入原生撤销栈，Ctrl+Z 整体回退；Esc 或切换文档即撤销。</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>默认离线</strong>
                    <p>Key 用系统密钥环加密，只在主进程使用；未配置时应用完全离线可用。</p>
                  </div>
                </li>
              </ul>
              <p className="modex-note">
                11 条内置指令 + 最多 40 条自定义；入口在欢迎区、输入框 <code>/</code> 菜单与编辑器右键菜单。
              </p>
            </div>

            <figure className="modex-frame modex-frame--blue reveal" style={{ '--delay': '100ms' } as CSSProperties}>
              <img src={aiDark} alt="MoDex 深色 AI 写作助手面板：对话、思考折叠与当前文档上下文" />
              <figcaption>AI 写作助手 · 深色主题</figcaption>
            </figure>
          </div>
        </section>

        <section className="modex-band modex-band--dark" id="local">
          <div className="wrap">
            <header className="modex-head modex-head--light reveal">
              <p className="section-label section-label-light">03 — Local by default</p>
              <h2>
                你的文档，
                <br />
                <em>不在云端。</em>
              </h2>
              <p className="modex-intro">
                纯离线、无需账号。保存前比对 sha256 版本；外部修改或删除先提示，不静默覆盖。删除进入系统回收站；文本读取上限 5 MB，BOM 与换行原样保留。
              </p>
            </header>

            <div className="modex-local-grid">
              <div className="modex-local-copy reveal">
                <p>
                  渲染层没有 Node 直连，所有能力经<code>window.api</code> 受控暴露；AI 网络请求只在主进程发出，
                  渲染层 CSP 仍是 <code>connect-src 'self'</code>。
                </p>
                <p>
                  本地图片经 <code>app://file/</code> 代理，Markdown 渲染固定 <code>html: false</code>；
                  模型输出的 HTML 不会被执行。
                </p>
              </div>
              <dl className="modex-security reveal" style={{ '--delay': '80ms' } as CSSProperties}>
                {securityRows.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="modex-frame modex-frame--dark reveal">
              <img src={dark} alt="MoDex 深色主题分栏视图" />
              <figcaption>深色主题 · 分栏</figcaption>
            </figure>
          </div>
        </section>

        <section className="modex-band" id="workspace">
          <div className="wrap">
            <header className="modex-head reveal">
              <p className="section-label">04 — Workspace</p>
              <h2>
                文件夹，
                <br />
                <em>而不是一个打开的文件。</em>
              </h2>
              <p className="modex-intro">
                同时打开多个文件夹，Codex 项目列表式侧栏；文件树按需展开、外部变更自动刷新。新建、重命名、删除到回收站、复制路径；粘贴或拖入图片自动落到文档目录 assets/ 并插入相对引用。
              </p>
            </header>

            <div className="modex-workspace-grid">
              <figure className="modex-frame modex-frame--blue reveal">
                <img src={workspace} alt="MoDex 多文件夹工作区：Codex 项目列表式侧栏与文件树" />
                <figcaption>多文件夹工作区</figcaption>
              </figure>
              <ul className="modex-checklist reveal" style={{ '--delay': '80ms' } as CSSProperties}>
                <li>
                  <span>01</span>
                  <div>
                    <strong>自动保存</strong>
                    <p>切换 / 新建 / 关闭 / 空闲 10 秒自动保存；保存失败中止，不丢数据。</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>外部变更</strong>
                    <p>保存前比对内容哈希；外部修改 / 删除先提示，支持重载、保留或另存。</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>图片与附件</strong>
                    <p>粘贴 / 拖入图片落到 <code>assets/</code>，插入相对路径，Ctrl+Z 可撤销。</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="modex-band modex-band--paper-2" id="details">
          <div className="wrap">
            <header className="modex-head reveal">
              <p className="section-label">05 — Details</p>
              <h2>
                很多细节，
                <br />
                <em>收在一个齿轮里。</em>
              </h2>
              <p className="modex-intro">
                统一设置页：通用 / 编辑 / 预览 / AI 助手 / 快捷键 / 关于与数据。7 套预览样式、同步滚动、内容宽度、Tab 宽度、编辑器字体、快捷键录制与设置备份。
              </p>
            </header>

            <div className="modex-details-grid">
              <figure className="modex-frame modex-frame--blue reveal">
                <img src={styleMenu} alt="MoDex 7 套预览样式切换菜单" />
                <figcaption>7 套预览样式</figcaption>
              </figure>
              <div className="modex-details-copy reveal" style={{ '--delay': '80ms' } as CSSProperties}>
                <ul className="modex-style-list">
                  {styleNames.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
                <p>
                  每套样式各自适配深浅主题；切换后持久化，重启恢复。预览支持同步滚动与内容宽度（680 / 820 / 全宽）。
                </p>
                <p>
                  应用级快捷键可录制自定义，带冲突检测与恢复默认；设置可导出 / 导入 JSON，不包含 API Key 与会话。
                </p>
              </div>
            </div>

            <div className="modex-settings-grid">
              <figure className="modex-frame reveal">
                <img src={settingsGeneral} alt="统一设置页 · 通用分区" />
                <figcaption>设置 · 通用</figcaption>
              </figure>
              <figure className="modex-frame reveal" style={{ '--delay': '80ms' } as CSSProperties}>
                <img src={settingsAi} alt="统一设置页 · AI 助手分区" />
                <figcaption>设置 · AI 助手</figcaption>
              </figure>
              <figure className="modex-frame reveal" style={{ '--delay': '160ms' } as CSSProperties}>
                <img src={settingsCommands} alt="统一设置页 · AI 指令子页" />
                <figcaption>设置 · AI 指令</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="modex-band modex-band--blue" id="download">
          <div className="wrap">
            <header className="modex-head modex-head--light reveal">
              <p className="section-label section-label-light">06 — Release 1.3.0</p>
              <h2>
                把 MoDex
                <br />
                <em>放到桌面上。</em>
              </h2>
              <p className="modex-intro">
                Windows 10/11 x64。安装包按用户安装、无需管理员权限；卸载保留设置、AI 会话与加密后的 API Key。
              </p>
            </header>

            <div className="modex-download-grid">
              <div className="modex-download-card reveal">
                <p className="modex-download-kicker">Download v1.3.0</p>
                <div className="modex-download-actions">
                  <a className="button button-solid" href={setupUrl} target="_blank" rel="noreferrer">
                    安装包 <span className="button-arrow" aria-hidden="true">↓</span>
                  </a>
                  <a className="button button-ghost" href={portableUrl} target="_blank" rel="noreferrer">
                    便携版 <span className="button-arrow" aria-hidden="true">↗</span>
                  </a>
                  <a className="button button-ghost" href={repoUrl} target="_blank" rel="noreferrer">
                    GitHub <span className="button-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className="modex-download-meta">
                  MoDex-1.3.0-setup.exe · 94.8 MB&nbsp;&nbsp;/&nbsp;&nbsp;MoDex-1.3.0-win32-x64-portable.zip · 132.1 MB
                </p>
                <p className="modex-download-note">
                  安装包未签名，首次运行 SmartScreen 可能提示「未知发布者」。不提供自动更新，请从 Releases 手动下载。
                </p>
                <details className="modex-sha">
                  <summary>校验文件（SHA-256）</summary>
                  <code>40e6090634e998354c4bd34006b345324cda1669269fe1723dd1e23cc16601f3  MoDex-1.3.0-setup.exe</code>
                  <code>2f553542664e4363f4c90c8a2f11e8025347efe03ba46b4712a2b72f7b345690  MoDex-1.3.0-win32-x64-portable.zip</code>
                </details>
              </div>

              <div className="modex-release reveal" id="release" style={{ '--delay': '80ms' } as CSSProperties}>
                <p className="modex-release-kicker">Release notes</p>
                {releases.map((release) => (
                  <a key={release.version} className="modex-release-row" href={release.href} target="_blank" rel="noreferrer">
                    <span className="modex-release-version">{release.version}</span>
                    <span className="modex-release-text">{release.text}</span>
                    <span className="modex-release-date">{release.date} ↗</span>
                  </a>
                ))}
                <a className="modex-release-more" href={releaseUrl} target="_blank" rel="noreferrer">
                  查看 v1.3.0 完整更新说明 ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
