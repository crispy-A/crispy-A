# Homepage concept · crispy-A

状态：设计稿（2026-12-02），未接入 `frontend/`，不参与生产构建。

> 范围调整（2026-12-02）：最终站只展示 MoDex → Duro，ACM 不展示。本设计稿保留早期三件作品（含 ACM）作为概念过程稿；实际实现以 `frontend/` 为准。

## 概念

「Klein Blue Gallery」：把个人站点做成一间蓝色展厅，而不是一张简历。首页先回答三个问题——你是谁、你做过什么、去哪里看更多；作品以展签的方式出现，详细内容留在各自的产品页。

- 主色：International Klein Blue `#002FA7`
- 纸张色：`#F2EFE6`
- 深色场：`#000D3D` / `#001A66`
- 强调：只用蓝、纸白、少量琥珀色状态点；没有渐变滥用、没有玻璃拟态堆叠。
- 字体：系统衬线（Iowan Old Style / Palatino / Georgia）+ 系统无衬线 + Cascadia Mono。无 Web 字体依赖。
- 3D：CSS perspective 窗口堆叠 + 指针视差 + 巨大描边 A；`prefers-reduced-motion` 下关闭。

## 页面结构

1. Hero：`crispy-A`、定位句、三件作品的窗口堆叠、公开数据。
2. Selected works：MoDex / ACM AI Agent / Duro，展签式大图 + 规格 + 外链。
3. Practice：本地优先 / 键盘优先 / 可验证。
4. Signals：GitHub 仓库与 SkillHub 技能账本。
5. Contact：GitHub / SkillHub；移除脚手架的 API 状态灯与版本号。

## 内容来源

- MoDex、ACM AI Agent、Duro 的 README 与仓库截图（均为本人仓库）。
- GitHub 公开仓库数量与 SkillHub 下载量，截至 2026-12。
- Duro 的界面为设计示意，余额使用 `¥ ••••` 占位，避免把假数据当成真实截图。
- 未使用实习经历、公司内部项目、简历时间线；简历由独立项目承载。

## 本地查看

直接打开 `index.html`（图片使用相对路径 `assets/`）。桌面 1440×900 与移动 390×844 已检查，无横向溢出；浏览器控制台无报错。

## 文件

- `index.html`：完整设计稿（CSS/JS 内联）
- `assets/`：仓库截图、图标、噪点纹理
- `shots/`：评审用截图，不参与页面
