# 项目交接文档 (Handoff)

## 1. 项目概览
- **仓库**: `chn-youbai/wangzhan`
- **默认分支**: `main`
- **产品定位**: 面向高考数学全板块复习，兼顾选择题、填空题和解答题。
- **当前阶段**: 已完成「高考数学」全部 **14 大核心知识板块**（概率统计、二项式定理、计数原理、立体几何、数列、三角函数、解三角形、函数、导数、直线和圆、圆锥曲线、不等式、复数、平面向量）开发，包含刷卡（SM-2）、归类脚手架、考法查漏、错因攻克与 JSON 导入导出备份。

## 2. 技术栈与目录结构
- **框架**: React 19 + Vite 6 + KaTeX + lucide-react（纯前端静态应用，零后端依赖）
- **包管理**: npm（`package-lock.json` 已锁定依赖）
- **核心文件**:
  - `package.json`: 脚本包含 `dev` (`vite`)、`build` (`vite build`)、`preview` (`vite preview`)
  - `vite.config.js`: 已配置 `base: '/'`（适配根域名部署）
  - `index.html`: 入口 HTML（`<html lang="zh-CN">`）
  - `src/App.jsx`: 顶部 14 板块切换 + 底部五视图导航，默认进入实练
  - `src/data/practice.js` 和 `src/utils/practice.js` 提供原创双问练习、数值核对与独立复习排期。上、中册按 2027 版、下册按 2026 版《经典重点册》印刷页标注相关考法。练习题和推导为新编内容，未收录扫描件。
  - 实练以稳定题目 ID 写入 `userState.practice`。两问独立答对后按 1、3、7、14 天复习，错误、提示后答对或推导卡住则 10 分钟后到期。只核对数值，证明由学生对照。用 `npm test` 检查题库与排期。
  - `src/components/`: `PracticeView.jsx`、`FlashcardView.jsx`、`ClassifyView.jsx`、`ChecklistView.jsx`、`FocusView.jsx`、`BackupModal.jsx`、`MathText.jsx`
  - `src/data/`: `knowledgeBase.js` 汇总 13 个独立数据模块（含 `vector.js`、`triangle.js` 等）与 `binomial`
  - `src/utils/storage.js`: `localStorage` 持久化、SM-2 间隔重复算法、JSON 导出
  - `src/index.css`: 移动端优先暖灰纸质风格样式

## 3. 部署方案与流水线（关键约束）
- **托管平台**: **腾讯云 EdgeOne Pages 国际版**（控制台已绑定 GitHub 仓库 `chn-youbai/wangzhan`）
- **为什么不用 GitHub Pages**: 用户明确要求**国内直接可访问、免绑卡、免备案、无需自有域名**。因此已移除原 `.github/workflows/deploy.yml` 并停用 GitHub Pages。
- **平台构建配置**:
  - **Project name**: `wangzhan`
  - **Acceleration region**: `Global (MLC excluded)`（免备案区域，包含亚太节点）
  - **Production branch**: `main`
  - **Preset framework**: `Vite`
  - **Root directory**: `./`
  - **Install command**: `npm install`
  - **Build command**: `npm run build`
  - **Build output directory**: `dist`
- **自动部署机制**: 每次向 `main` 分支 `git push` 后，EdgeOne Pages 会自动拉取最新代码、执行构建并上线；向其他分支推送或发起 PR 会生成预览部署。
- **注意**: 不要随意修改 `vite.config.js` 中的 `base: '/'`（除非改用子路径托管），否则会导致静态资源路径 404。

## 4. 免费额度与后续扩展说明
- 每月 500 次构建、单文件 ≤ 25 MB、单项目 ≤ 20,000 文件、总存储 5 GB。
- 如后续需要服务端接口/全栈能力，可直接使用 EdgeOne Pages 提供的 `edge-functions/`（边缘函数）或 `cloud-functions/`（Node.js / Python 云函数）以及 KV / Blob 存储，无需另购服务器。
- 如后续需要更换默认 `*.edgeone.app` 域名，可在控制台绑定自定义域名（`Global (MLC excluded)` 区域无需备案）或重建项目更改 `Project name`。

## 5. 本地验证命令
```bash
npm install
npm run build
```

## 6. 给下一位 AI 的开发提示
1. 读取本仓库现有文件（尤其是 `package.json`、`vite.config.js`、`src/App.jsx`）。
2. 先与用户确认网站定位、页面结构、视觉风格和交互需求，再开始编写业务页面代码。
3. 如果使用了前端路由（如 `react-router-dom`），注意静态托管的 SPA fallback（在 EdgeOne Pages 中通常需确认是否需要 `edgeone.json` 的 rewrite 规则，或优先使用兼容静态部署的路由配置）。
4. 每次修改完成后，务必在本地运行 `npm run build` 验证无报错，再提交并推送到 `main` 分支以触发 EdgeOne Pages 自动部署。
