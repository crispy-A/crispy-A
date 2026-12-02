---
title: 当前状态
updated: 2026-12-02
---

# 当前状态

> 每次任务开始读这里，结束前在「交接日志」追加一条。Open Items 解决后删掉对应行。全文保持 ≤ 120 行。

## 进行中

- 首页改版设计稿已完成（`design-drafts/homepage/`），等待用户确认后落地 React。
- 简历方向已由独立项目承载；本仓库的需求 0001 仍为 proposed，待标 moved。

## 下一步（待用户定）

1. 首页：确认设计方向 → 写需求 0002 → 替换 `frontend/src/App.tsx` / `styles.css`，新增静态内容数据文件。
2. 简历：本仓库不再实现；把 `requirements/0001-resume-module.md` 标 moved（需用户确认）。
3. 第一个带 CRUD 的业务模块：加 PUT / PATCH / DELETE 路由时同步扩展 CORS 方法白名单。
4. 登录限流（按 IP + 账号）与审计日志。
5. CI：`go vet` + `go test` + `npm run build` + `node scripts/docs-check.mjs`。
6. 需要单二进制部署时，用 `embed` 把前端产物打进 Go 服务。

## Open Items

- [ ] `design-drafts/resume/` 是否入库（约 2.3 MB 截图）——暂时保留在工作区，不入库、不忽略；`design-drafts/homepage/` 已作为设计稿入库（评审截图已忽略）。
- [ ] 两套部署拓扑并存（宿主机 Nginx 托管 dist → 8080；`web` 容器 → 8081），`deploy/README.md` 推荐前者、`start.sh` / `RELEASE.md` 使用后者，文档未明确推荐哪种。
- [ ] 登录接口没有限流 / 验证码。
- [ ] 没有改密、找回密码（管理员密码创建后只能直接更新 `users.password_hash`）；refresh token 未实现「重放即全量撤销」。
- [ ] `sessions` 表无清理：过期 / 撤销的会话永久留存。
- [ ] 没有 CI、没有生产监控埋点。
- [ ] 前端尚未做登录页与后台 UI，refresh 接入时需单飞并限制重试。

## 已知限制（设计层面，不打算近期改）

- 迁移只向上，无自动回滚；发布前必须备份（`RELEASE.md`）。
- access token 登出后最多 15 分钟内仍有效（[ADR-0001](adr/0001-auth-model.md)）。

## 交接日志（只追加，新的在上）

### 2026-12-02 · 首页设计稿（Klein Blue Gallery）· agent

- 做了什么：新增 `design-drafts/homepage/`（`index.html`、README、MoDex / ACM / Duro 本地截图与噪点纹理）；定位为个人产品展厅，含 Hero、Selected works、Practice、Signals、Contact；移除脚手架 API 状态灯与版本号；未改 `frontend/`、`backend/`。
- 验证：1440×900 与 390×844 浏览器检查，无横向溢出、无控制台报错、图片全部加载；`node scripts/docs-check.mjs` → 0 errors / 0 warnings / 17 files。`npm run build` 未跑（未改前端代码）。
- 未完成：React 落地待确认；需求 0002 与 0001 moved 未落盘；产品详情页需另立需求与路由 ADR。
- 下一步：用户确认方向后写需求 0002，替换 `frontend/src/App.tsx` / `styles.css`，新增静态内容数据文件。

### 2026-11-30 · 文档系统 P1 + P2 · agent

- 做了什么：新增 `AGENTS.md`（命令 / 环境坑 / 约束 / 验证清单 / 文档协议 / 文档地图）、`CLAUDE.md` 桥接、`docs/`（索引、overview、architecture、需求 0001 草案、ADR 0001–0003、solutions ×4、runbooks 索引、模板 ×4）、`scripts/docs-check.mjs`；README 更新目录树、加文档导航，鉴权 / 数据库细节迁到 `architecture.md`，已知限制 / 下一步迁到本文件；删除 `.artifacts/arch/` 下的架构图与生成脚本（未入库文件，按用户决定不纳入版本控制）。
- 验证：`node scripts/docs-check.mjs` → 0 errors / 0 warnings / 17 files；负向测试（临时坏链接、幽灵路径、ADR 跳号、未索引文档）→ 5 errors 全部命中，清理后恢复 0。`go build/vet/test` 与 `npm run build` 未跑：本次未改 Go / TS 代码。
- 未完成：简历模块方向待选；`design-drafts/` 去向待定。
- 下一步：用户审阅 `docs/`；选定简历方向后写 ADR-0004，并把需求 0001 置为 accepted。
