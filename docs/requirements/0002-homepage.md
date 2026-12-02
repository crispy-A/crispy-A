---
title: 需求 0002 · 首页（个人产品展厅）
status: accepted
updated: 2026-12-02
---

# 需求 0002：首页（个人产品展厅）

> status: accepted。2026-12-02 用户确认：首页定位为个人产品展厅，只展示 MoDex 与 Duro（按此顺序），不展示 ACM；确认落地 React。设计稿见 `design-drafts/homepage/`。

## 背景

原首页是脚手架演示：一个字母 A、API 状态灯和版本号。项目定位已经明确为「个人产品展示入口」，首页需要承担三件事：

1. 说明作者是谁、做什么；
2. 用可看的界面与规格展示已完成的个人产品；
3. 把访问者带到 GitHub / SkillHub / 后续的产品详情页。

简历与实习经历不在本仓库展示；简历方向已由独立项目承载（见 [需求 0001](0001-resume-module.md)，状态 moved）。

## 目标

- 首页展示 MoDex → Duro 两件作品，顺序固定；不出现 ACM。
- 信息架构：Hero → Selected works → Practice → Signals → Contact。
- 视觉：Klein Blue（`#002FA7`）主色 + 纸白，系统字体，CSS 3D 窗口堆叠，指针视差。
- 内容与代码分离：项目、仓库、技能、原则集中在 `frontend/src/content.ts`。
- 移除脚手架的 API 状态灯与 `v0.1.0` 版本号；首页是静态内容，不依赖后端即可打开。
- 保持响应式、焦点可见、`prefers-reduced-motion` 可用。

## 非目标

- 简历、实习经历、公司内部项目（独立项目 / 不公开）。
- 站内产品详情页（`/works/modex` 等）；二期另立需求并评估路由方案。
- 后台编辑、CMS、内容接口；当前内容为静态数据。
- 多语言、登录页与后台 UI。

## 待决问题

- 无。方向、项目范围、颜色与 React 落地已确认；产品详情页留给后续需求。

## 方案

### 信息架构

- **Hero**：`crispy-A`、定位句、MoDex / Duro 两层窗口堆叠、公开数据。
- **Selected works**：两件作品，展签式大图 + 规格 + 外链；MoDex 正常布局，Duro 反置布局。
- **Practice**：本地优先 / 键盘优先 / 可验证。
- **Signals**：GitHub 仓库账本 + SkillHub 技能下载量。
- **Contact**：GitHub / SkillHub；页脚品牌水印。

### 代码与数据

| 路径 | 职责 |
|---|---|
| `frontend/src/App.tsx` | 页面结构、组件、滚动 reveal、指针视差、导航状态 |
| `frontend/src/content.ts` | 项目、规格、链接、仓库、技能、原则、跑马灯文案 |
| `frontend/src/styles.css` | Klein Blue 设计令牌、布局、3D、动效、响应式 |
| `frontend/src/assets/` | MoDex 截图、Duro 图标、噪点纹理（本地资源） |

无新增运行时依赖；不上路由、不上状态库。`frontend/src/api.ts` 保留为后续接口入口，首页当前不调用。

### 视觉与交互

- 色板：Klein Blue `#002FA7`、深蓝 `#000D3D` / `#001A66`、纸白 `#F2EFE6`、墨蓝 `#071033`。
- 字体：系统衬线（Iowan Old Style / Palatino / Georgia）+ 系统无衬线 + Cascadia Mono；无 Web 字体请求。
- 3D：CSS perspective 窗口堆叠；Hero 内 Duro 卡片前置、MoDex 大窗后置；鼠标移动时轻微倾斜。
- 动效：IntersectionObserver reveal、跑马灯、滚动线；`prefers-reduced-motion` 下关闭动画，保留内容可见的兜底。
- 可访问性：语义 section、图片 alt、`aria-hidden` 装饰元素、`:focus-visible`、固定导航的 `scroll-margin-top`。

## 验收标准

| # | 标准 | 验证命令 / 方式 | 期望输出 |
|---|---|---|---|
| 1 | 首页只展示 MoDex 与 Duro，顺序为 MoDex → Duro；无 ACM、无 API 状态灯、无 `v0.1.0` | 打开首页 + 代码检索 | 页面与文案符合；无上述元素 |
| 2 | 项目数据、链接、下载地址正确 | MANUAL：逐项点击 GitHub / Releases / SkillHub | 均可达，外链新标签打开 |
| 3 | 1440×900 与 390×844 无横向溢出，导航锚点不被固定头遮挡 | MANUAL：浏览器设备模拟 | `scrollWidth === innerWidth`；锚点内容完整可见 |
| 4 | 图片全部加载，控制台无报错 | MANUAL：打开 DevTools Console | 无 error / 无 404 |
| 5 | 生产构建通过 | `cd frontend && npm run build` | exit 0；`tsc -b` 与 `vite build` 成功 |
| 6 | 文档校验通过 | `node scripts/docs-check.mjs` | 0 errors / 0 warnings |

## 验证命令

```bash
cd frontend
npm run build

cd ..
node scripts/docs-check.mjs
```

后端未改动，`go build/vet/test` 不在本次验收范围。

## 变更记录

- 2026-12-02：从 `design-drafts/homepage/` 设计稿落地；确认只展示 MoDex / Duro，ACM 不展示；React 实现（agent）。
