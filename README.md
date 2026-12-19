# Biz Novel Studio Site

Biz Novel Studio 的独立品牌官网，承载两个开源项目的产品介绍和入口：

- [Biz Novel Studio](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant)，可视化 AI 长篇小说创作工作台
- [Ani Book Skill](https://github.com/ExplosiveCoderflome/ani-book-skill)，支持中文和英文长篇的便携 Agent Skill

## 技术栈

- Astro 静态生成
- TypeScript 配置
- React Islands 按需接入复杂局部交互
- MDX 和 Content Collections 作为后续内容扩展方向
- GitHub Actions + GitHub Pages 作为当前预览部署

官网源码与两个产品仓库保持分离。

## 本地预览

需要 Node.js 22.23.4 或更高版本，以及 pnpm：

```bash
pnpm install
pnpm dev
```

构建生产文件：

```bash
pnpm build
```

构建产物输出到 `dist/`。

## 部署

`.github/workflows/deploy.yml` 会先运行 Astro 构建，再把 `dist/` 部署到 GitHub Pages。绑定 `biznovelstudio.com` 前，需要先确认当前 Mintlify 文档站已经迁移到 `docs.biznovelstudio.com`，避免两个站点争用同一个根域名。

## 页面职责

这个仓库只放品牌落地页、产品截图和公共导航。主项目代码、Skill 代码与技术文档继续保留在各自仓库，不会因为拉取产品项目而下载这个站点。
