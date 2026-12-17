# tune450 的个人主页与博客

一个纯静态的中文个人主页与博客：Astro 生成页面，Markdown 写文章，Pagefind 提供全文搜索，可免费部署到 GitHub Pages。视觉上借用了 [arthals.ink](https://arthals.ink/) 那种克制、以内容为主的阅读体验，但代码来自开源的 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure)（未复制 arthals.ink 的私有代码）。

## 预览

以下截图均由本地实际构建后的页面生成。

| 首页 | 博客列表 |
| --- | --- |
| ![首页](docs/screenshots/home.png) | ![博客列表](docs/screenshots/blog.png) |

| 文章页 | 手机端首页（390px） |
| --- | --- |
| ![文章页](docs/screenshots/article.png) | ![手机端首页](docs/screenshots/mobile-home.png) |

## 已实现的功能

- 首页：头像、简介、最新文章
- 博客：分页列表、文章详情、标签、归档
- 阅读体验：Markdown 排版、代码高亮与复制、数学公式（KaTeX）、目录、图片缩放
- 站内搜索：Pagefind 纯静态全文搜索，可按标签筛选
- 浅色 / 深色主题、手机端响应式布局
- RSS、sitemap、robots.txt、Open Graph 分享卡片
- 界面中文化：导航、按钮、主题提示、版权区、标签筛选等
- 不包含评论、动态、相册和后台，也不需要服务器或数据库

## 本地运行

环境要求：Node.js `>= 22.12.0`、npm；可选 Git。首次安装依赖和构建时建议联网。

```bash
cd astro-blog
npm install

# 开发模式（热更新）
npm run dev

# 生产构建，产物输出到 dist/
npm run build

# 本地预览构建产物
npm run preview
```

默认开发 / 预览地址是 <http://localhost:4321>（若端口被占用，命令会提示新端口）。

> 预览或线上访问时请使用无尾斜杠路径，例如 `/blog/writing-with-markdown`。项目设置了 `trailingSlash: 'never'`；直接给规范地址加 `/` 可能得到 404。另外，不要用 `file://` 直接打开 `dist/index.html`，搜索和脚本需要 HTTP 环境。

## 写一篇新文章

在 `src/content/blog/` 下新建 Markdown 文件，例如 `my-first-post.md`：

````md
---
title: 我的第一篇文章
description: 用一两句话概括这篇文章，它会显示在列表、搜索和分享卡片里。
publishDate: 2026-12-20
tags:
  - 随笔
---

正文从这里开始。可以写 **加粗**、`行内代码`、列表、引用、表格和图片。

## 小标题

行内公式：$E = mc^2$

独立公式：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

```ts
console.log('Hello, world!')
```
````

说明：

- `title` 最多 60 个字符，`description` 最多 160 个字符，二者必填。
- `publishDate` 必填，格式建议 `YYYY-MM-DD`。
- `tags` 可选，会自动生成对应标签页。
- 可选字段：`updatedDate`、`heroImage`、`draft: true`（草稿）、`pin: true`（置顶）。
- 文件名就是文章 URL 的一部分，建议使用小写英文和连字符：`src/content/blog/my-first-post.md` → `/blog/my-first-post`。
- 页面已自动显示文章标题，正文无需重复写一级标题。
- 图片可放到 `public/images/`，再用 `![图片描述](/images/文件名.png)` 引用。

现有两篇示例文章在 `src/content/blog/hello-world.md` 和 `src/content/blog/writing-with-markdown.md`，可以直接改写或删除。

## 换成你自己的内容

| 想修改的内容 | 位置 |
| --- | --- |
| 站点标题、作者、描述、菜单、GitHub / RSS 链接 | `src/site.config.ts` |
| 线上域名、字体、Markdown 扩展、站点配置 | `astro.config.ts` |
| 头像（首页与页脚） | `src/assets/avatar.png` |
| 社交分享图（1200×630） | `public/images/social-card.png` |
| 浏览器 favicon | `public/favicon/` |
| 关于页自我介绍 | `src/pages/about.astro` |
| 首页“关于”摘要 | `src/pages/index.astro` |
| 中文界面文案 | `src/components/theme/` 下的组件 |

当前的 `t.` 字母头像、分享图和 favicon 是为这个脚手架生成的抽象占位品牌素材，不是你的个人照片；两篇示例文章也是占位内容。上线前按需要替换即可。`scripts/generate-brand-assets.mjs` 是生成这些占位素材的脚本，仅用于复现，不是运行站点的必需依赖。

站点的 `site` 默认是 `https://tune450.github.io`，社交链接默认指向 `https://github.com/tune450`；它们对应本地的 tune450 身份，如与实际部署地址不同请一并修改。

## 部署到 GitHub Pages

目标仓库是 [tune450/tune450.github.io](https://github.com/tune450/tune450.github.io)，站点地址为 <https://tune450.github.io/>。仓库的默认分支是 `master`，仓库根目录就是 Astro 项目的根目录（即本地 `astro-blog` 里的内容）。

项目包含 `.github/workflows/deploy.yml`，推送到 `master`（或 `main`）后由 GitHub Actions 自动运行 `npm ci` 和 `npm run build`，再部署 `dist/` 到 GitHub Pages。仓库的 **Settings → Pages → Build and deployment → Source** 应保持为 **GitHub Actions**；无需配置任何仓库 Secret，页面及搜索索引都在构建时生成。

### 发布更新

```bash
git add .
git commit -m "更新内容"
git push
```

也可以在 GitHub 仓库的 **Actions → Deploy to GitHub Pages → Run workflow** 手动触发。工作流完成后访问 <https://tune450.github.io/>；首次或缓存未刷新时可稍等片刻。

### 迁移或重建仓库

1. 创建一个公开仓库并命名为 `tune450.github.io`（只有这个仓库名会得到根地址 `https://tune450.github.io/`）。
2. 将项目文件放在仓库根目录并推送到默认分支（本仓库用 `master`；工作流也支持 `main`）。
3. 在 **Settings → Pages → Build and deployment** 将 **Source** 设为 **GitHub Actions**，然后运行或等待工作流。

说明：

- 工作流假设仓库根目录就是 `astro-blog`，不是外层工作区。
- 工作流使用 Node 22、`npm ci`、`npm run build`、`actions/upload-pages-artifact` 和 `actions/deploy-pages`，权限只需 `contents: read`、`pages: write`、`id-token: write`。
- 如果仓库不叫 `tune450.github.io`，站点会位于 `/<仓库名>/` 子路径，需要同时调整 `astro.config.ts` 中的 `site` 和 `base`（以及其他绝对路径配置）并重新验证；本项目尚未验证子路径部署，最省事的是使用同名仓库。
- 以后绑定自定义域名时，再修改 `site` 并在 GitHub Pages 设置中配置域名与 DNS；这会产生域名费用。
- 公开仓库的 GitHub Pages 通常免费，本项目没有后端、数据库或服务器租费；主要成本是你的写作与维护时间。

## 项目结构

```text
tune450.github.io/
├─ src/
│  ├─ content/blog/          文章 Markdown
│  ├─ pages/                 首页、博客、归档、标签、搜索、关于
│  ├─ components/theme/      本地化的中文主题组件
│  ├─ plugins/               标题锚点、代码块、KaTeX 等扩展
│  ├─ assets/avatar.png      头像
│  ├─ site.config.ts         站点信息与功能开关
│  └─ content.config.ts      文章 frontmatter 校验
├─ public/                   favicon、分享图、静态图片
├─ docs/screenshots/         README 预览截图
├─ scripts/                  素材生成与清理脚本
├─ astro.config.ts           域名、字体、Markdown、主题集成
├─ .github/workflows/deploy.yml
└─ package.json
```

## 已验证与已知边界

- `npm run build` 通过：Astro 类型检查与构建无错误；当前生成 12 个页面，搜索索引和 RSS 正常。
- 使用本机 Edge 无头浏览器实测桌面端、390px 手机视口、浅色与深色主题，页面无横向溢出。
- 实测搜索“数学公式”返回《用 Markdown 写作》及对应章节；搜索筛选标签显示为中文。
- 构建日志可能提示 Astro 的 `markdown.remarkPlugins / rehypePlugins` 配置项已弃用，这是上游主题兼容提示，不影响产物。
- 搜索为纯前端静态索引，修改文章后需要重新构建才会更新索引。
- `LICENSE` 保留了上游主题的 Apache-2.0 许可；你可以在仓库中另外添加自己的文章版权声明。
