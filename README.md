# Biz Novel Studio Site

Biz Novel Studio 的独立品牌落地页，承载两个开源项目的产品介绍和入口：

- [Biz Novel Studio](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant)，可视化 AI 长篇小说创作工作台
- [Ani Book Skill](https://github.com/ExplosiveCoderflome/ani-book-skill)，支持中文和英文长篇的便携 Agent Skill

## 本地预览

这是一个无构建依赖的静态站点。可以直接打开 `index.html`，也可以运行任意静态服务器：

```bash
python -m http.server 4173
```

然后访问 `http://localhost:4173`。

## 部署

`.github/workflows/deploy.yml` 会把仓库部署到 GitHub Pages。绑定 `biznovelstudio.com` 前，需要先确认当前 Mintlify 文档站已经迁移到 `docs.biznovelstudio.com`，避免两个站点争用同一个根域名。

## 页面职责

这个仓库只放品牌落地页、产品截图和公共导航。主项目代码、Skill 代码与技术文档继续保留在各自仓库，不会因为拉取产品项目而下载这个站点。
