# Zyper 的个人主页与博客

一个纯静态的中文个人主页与博客：Astro 生成页面，Markdown 写文章，Pagefind 提供全文搜索，正式站点托管在 Cloudflare Pages（<https://zyper.pages.dev/>），GitHub Pages 作为自动同步的备用地址。视觉上借用了 [arthals.ink](https://arthals.ink/) 那种克制、以内容为主的阅读体验，但代码来自开源的 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure)（未复制 arthals.ink 的私有代码）。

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
| 关于页自我介绍 | `src/pages/about/index.astro` |
| 首页“关于”摘要 | `src/pages/index.astro` |
| 中文界面文案 | `src/components/theme/` 下的组件 |

当前的 `Z.` 字母头像、分享图和 favicon 是为 Zyper 生成的品牌素材，不是你的个人照片；两篇示例文章也是占位内容。上线前按需要替换即可。`scripts/generate-brand-assets.mjs` 是生成这些素材的脚本（`npm run generate:assets`），仅用于复现，不是运行站点的必需依赖。

站点的 `site` 默认是正式主域 `https://zyper.pages.dev`，社交链接和关于页指向真实的 GitHub 账号 `https://github.com/tune450`。如需临时把构建指向其它地址，可在构建环境设置 `SITE_URL`。

## 部署与自动发布

### 正式主域：Cloudflare Pages

正式站点地址为 <https://zyper.pages.dev/>。Cloudflare Pages 项目名为 `zyper`，已通过 Git 集成连接 GitHub 仓库 [tune450/tune450.github.io](https://github.com/tune450/tune450.github.io)：

- 生产分支：`master`（仓库根目录就是 Astro 项目根目录）
- 构建命令：`npm run build`
- 输出目录：`dist`
- 构建环境变量：`NODE_VERSION=22`
- 自动部署：推送到 `master` 后由 Cloudflare Pages 自动安装依赖、构建并发布

不需要手动上传 `dist/`，也不需要把 Cloudflare Token 放进仓库。页面、RSS、sitemap 和 Pagefind 搜索索引都在构建时生成；`site` 已是 `https://zyper.pages.dev`，所以 canonical、Open Graph、RSS 与 sitemap 都指向正式主域。

### 自动同步的备份：GitHub Pages

同一推送也会触发仓库里的 `.github/workflows/deploy.yml`，由 GitHub Actions 构建后更新备用地址 <https://tune450.github.io/>。两条流水线使用同一份源码；备用地址里的 canonical 等链接会指回正式主域。若只需要一个发布渠道，可以删除该工作流；保留它则不依赖 Cloudflare 也可完成构建校验和回退。

### 发布更新

```bash
git add .
git commit -m "更新内容"
git push
```

推送后访问 <https://zyper.pages.dev/> 即可看到更新（CDN 可能需要短暂刷新）。部署记录在 Cloudflare 控制台的 **Workers & Pages → zyper → Deployments**；GitHub Actions 的构建记录在仓库 **Actions → Deploy to GitHub Pages**，也可在那里手动触发备用部署。

### 迁移或成本

- Cloudflare 的 Git 集成、生产分支和 `NODE_VERSION` 等设置在 Cloudflare Pages 项目里，不在仓库中；换账号或删除项目后需要重新创建项目并绑定仓库（本地的 `astro.config.ts` 不需要改）。
- 工作流和文档都假设仓库根目录就是 Astro 项目根目录；GitHub Actions 使用 Node 22、`npm ci`、`npm run build`、`actions/upload-pages-artifact` 和 `actions/deploy-pages`，权限只需 `contents: read`、`pages: write`、`id-token: write`。
- 当前使用平台提供的 `zyper.pages.dev`，无需购买域名，也没有后端、数据库或服务器租费；以后若购买自定义域名，需要在 Cloudflare Pages 添加域名、配置 DNS，并修改 `astro.config.ts` 的 `site`。
- `zyper.pages.dev` 是 Cloudflare Pages 项目名决定的；若改名，需要连同域名、`site`、`SITE_URL` 和仓库里的品牌信息一并更新。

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
- 正式主域为 `https://zyper.pages.dev`；构建产物里的 canonical、`og:url`、`og:image`、RSS 与 sitemap 均使用该域名。站内只有真实的 GitHub 账号 `tune450` 仍保留旧用户名。
- 使用本机 Edge 无头浏览器实测桌面端、390px 手机视口、浅色与深色主题，页面无横向溢出。
- 实测搜索“数学公式”返回《用 Markdown 写作》及对应章节，搜索“Zyper”返回《你好，世界》和关于页；搜索筛选标签显示为中文。
- 构建日志可能提示 Astro 的 `markdown.remarkPlugins / rehypePlugins` 配置项已弃用，这是上游主题兼容提示，不影响产物。
- 搜索为纯前端静态索引，修改文章后需要重新构建才会更新索引。
- `LICENSE` 保留了上游主题的 Apache-2.0 许可；你可以在仓库中另外添加自己的文章版权声明。
