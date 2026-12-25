import modexHero from './assets/modex/hero.webp'
import modexAi from './assets/modex/ai-light.webp'

export const githubUrl = 'https://github.com/crispy-A'
export const skillhubUrl = 'https://www.skillhub.cn/user/user_b1700778'

export type LinkItem = {
  label: string
  href: string
}

export type Spec = {
  label: string
  value: string
}

export type Project = {
  id: 'modex' | 'duro'
  index: string
  kicker: string
  title: string
  subtitle: string
  description: string
  specs: Spec[]
  links: LinkItem[]
  path?: string
  images?: {
    primary: string
    detail?: string
    primaryAlt: string
    detailAlt?: string
    caption: string
  }
}

export const projects: Project[] = [
  {
    id: 'modex',
    index: '001',
    kicker: 'Desktop / Local-first',
    title: 'MoDex',
    subtitle: '本地优先的 Markdown 工作台',
    description:
      '编辑、预览、文件管理与 AI 写作助手收进一个桌面窗口。源码是唯一事实源，7 套预览样式加第 4 种实时渲染视图；DeepSeek 助手可选，文档和密钥都留在本机。',
    specs: [
      { label: 'Year', value: '2026' },
      { label: 'Role', value: 'Design / Build' },
      { label: 'Stack', value: 'Electron · ES Modules' },
      { label: 'Checks', value: '283 unit · 239 E2E' },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/crispy-A/MoDex' },
      { label: 'Download', href: 'https://github.com/crispy-A/MoDex/releases' },
    ],
    path: '/works/modex',
    images: {
      primary: modexHero,
      detail: modexAi,
      primaryAlt: 'MoDex 的三栏界面：文件树、编辑区、预览区',
      detailAlt: 'MoDex 的可选 AI 写作助手面板',
      caption: 'MoDex v1.3.0 · Windows · MIT',
    },
  },
  {
    id: 'duro',
    index: '002',
    kicker: 'Desktop / Utility',
    title: 'Duro',
    subtitle: '桌面上的模型余额仪表',
    description:
      '一个常驻桌面的小挂件，聚合 DeepSeek、New API、OpenRouter 等平台余额。可拖动、可隐藏到托盘，低余额时提醒；凭证只在主进程加密保存。',
    specs: [
      { label: 'Year', value: '2026' },
      { label: 'Role', value: 'Design / Build' },
      { label: 'Stack', value: 'Electron · React' },
      { label: 'Focus', value: 'Multi-provider · safeStorage' },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/crispy-A/Duro' }],
  },
]

export const repos: LinkItem[] = [
  { label: 'MoDex', href: 'https://github.com/crispy-A/MoDex' },
  { label: 'Duro', href: 'https://github.com/crispy-A/Duro' },
  { label: 'crispy-A', href: 'https://github.com/crispy-A/crispy-A' },
]

export const repoDescriptions: Record<string, string> = {
  MoDex: 'Local-first Markdown editor',
  Duro: 'LLM balance widget',
  'crispy-A': 'This site · Go + React',
}

export type Skill = {
  name: string
  description: string
  downloads: string
  href: string
}

export const skills: Skill[] = [
  {
    name: '项目 Harness 初始化',
    description: 'Project bootstrap',
    downloads: '424',
    href: 'https://www.skillhub.cn/skills/user_b1700778/bootstrap-project-harness',
  },
  {
    name: 'Harness 驱动交付',
    description: 'Delivery workflow',
    downloads: '420',
    href: 'https://www.skillhub.cn/skills/user_b1700778/harness-driven-delivery',
  },
  {
    name: 'reAsk',
    description: 'Requirements clarification',
    downloads: '143',
    href: 'https://www.skillhub.cn/skills/user_b1700778/reask',
  },
]

export type Principle = {
  index: string
  title: string
  description: string
}

export const principles: Principle[] = [
  {
    index: '01',
    title: '本地优先',
    description: '能离线完成的事，不发给服务器。数据在手里，工具才真正属于你。',
  },
  {
    index: '02',
    title: '键盘优先',
    description: '常用动作有快捷键，鼠标不是唯一路径。界面应该跟上手的速度，而不是反过来。',
  },
  {
    index: '03',
    title: '可验证',
    description: '界面之外，用测试、验收清单和真实的边界条件兜底。好看不是唯一指标。',
  },
]

export const marqueeItems = [
  'Local-first',
  'Keyboard-first',
  'AI-native',
  'Open source',
  'Designed & built',
  'Since 2024',
]
