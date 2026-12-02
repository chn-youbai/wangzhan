# 项目交接文档 (Handoff)

## 1. 项目概览
- **仓库**: `chn-youbai/wangzhan`
- **默认分支**: `main`
- **当前阶段**: 已完成前端工程初始化与国内可直连的自动部署打通，尚未开始具体业务页面内容开发（当前页面为最小化部署验证页）。

## 2. 技术栈与目录结构
- **框架**: React 19 + Vite 6（JavaScript / JSX，无额外 UI 库）
- **包管理**: npm（`package-lock.json` 已锁定依赖）
- **核心文件**:
  - `package.json`: 脚本包含 `dev` (`vite`)、`build` (`vite build`)、`preview` (`vite preview`)
  - `vite.config.js`: 已配置 `base: '/'`（适配根域名部署）
  - `index.html`: 入口 HTML（`<html lang="zh-CN">`）
  - `src/main.jsx`: React 挂载入口
  - `src/App.jsx`: 当前仅含最小测试页与计数器按钮（注意：文案中还遗留“GitHub Pages”字样，后续开发正式页面时直接替换即可）
  - `src/index.css`: 最小基础样式
  - `.gitignore`: 忽略 `node_modules`、`dist`、`*.local` 等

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
