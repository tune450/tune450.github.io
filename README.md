# Zyper — Personal Site & Blog

A static, English-language personal site built with Astro, Markdown and Pagefind. The primary site is hosted on Cloudflare Pages at <https://zyper.pages.dev/>, with a GitHub Pages mirror at <https://tune450.github.io/>. The reading experience is inspired by the calm, content-first style of [arthals.ink](https://arthals.ink/), while the implementation uses the open-source [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure) (no private code was copied from arthals.ink).

## Preview

These screenshots were captured from the actual production build. (Dark mode was used for the captures.)

| Home | Blog |
| --- | --- |
| ![Home](docs/screenshots/home.png) | ![Blog](docs/screenshots/blog.png) |

| Article | Mobile home (390px) |
| --- | --- |
| ![Article](docs/screenshots/article.png) | ![Mobile home](docs/screenshots/mobile-home.png) |

## Features

- Home page with avatar, short introduction, latest posts and an Education card for Shanghai Jiao Tong University
- Blog with paginated post lists, article pages, tags and yearly archives
- Reading experience: Markdown typography, syntax highlighting with a copy button, KaTeX math, table of contents and image zoom
- Static full-text search with Pagefind, including tag filters
- Light and dark themes, responsive on mobile
- RSS, sitemap, robots.txt and an Open Graph social card
- English interface throughout: navigation, buttons, theme messages, footer, search UI, filters and accessibility labels (HTML `lang="en"`)
- Footer with a green-dot motto — “云散月明谁点缀，天容海色本澄清” — and GitHub, Email and RSS links (the email is `taozijun@sjtu.edu.cn`)
- Browser-based editing at `/admin` with Sveltia CMS: create, edit and delete posts and upload images from any device
- No comments, activity feed, photo gallery, own server or database required (the admin page is a static client that talks directly to GitHub)

## Run locally

Requirements: Node.js `>= 22.12.0` and npm. Internet access is needed for the initial dependency install. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

```bash
cd astro-blog
npm install

# Development server with hot reload
npm run dev

# Production build; output goes to dist/
npm run build

# Preview the production build locally
npm run preview
```

The default dev/preview address is <http://localhost:4321> (a different port is reported if 4321 is already in use).

> Use extensionless URLs in previews and on the live site, for example `/blog/writing-with-markdown`. The project sets `trailingSlash: 'never'`, so appending `/` to a canonical URL may return 404. Do not open `dist/index.html` via `file://`: search and scripts need HTTP.

## Write a new post

Create a Markdown file under `src/content/blog/`, for example `my-first-post.md`:

````md
---
title: My First Post
description: A short summary for post lists, search and social cards.
publishDate: 2026-12-20
tags:
  - Notes
---

Start writing here. You can use **bold**, `inline code`, lists, quotes, tables and images.

## A section heading

Inline math: $E = mc^2$

Display math:

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

```ts
console.log('Hello, world!')
```
````

Notes:

- `title` is limited to 60 characters and `description` to 160; both are required.
- `publishDate` is required; `YYYY-MM-DD` is recommended.
- `tags` is optional and generates tag pages automatically.
- Optional fields: `updatedDate`, `heroImage`, `draft: true` (hidden), `pin: true` (pinned).
- The filename becomes part of the URL; lowercase words and hyphens are recommended: `src/content/blog/my-first-post.md` → `/blog/my-first-post`.
- The page renders the title automatically, so do not repeat it as an H1 in the body.
- Put images in `public/images/` and reference them as `![Alt text](/images/file-name.png)`.

Two English sample posts are included: `src/content/blog/hello-world.md` and `src/content/blog/writing-with-markdown.md`. Edit or remove them freely.

## Edit in the browser (Sveltia CMS)

The admin page is available at <https://zyper.pages.dev/admin>; the backup address is <https://tune450.github.io/admin>. It is a static page powered by [Sveltia CMS](https://sveltiacms.app/) and commits directly to the `master` branch on GitHub. A save is therefore also a publish: GitHub Actions rebuilds both sites.

### One-time sign-in

The CMS uses Sveltia's official **access-token method**, restricted to token sign-in. No OAuth server, client secret or fine-grained token is stored in this repository.

1. Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) for your GitHub account. Choose an expiry that suits you. Under **Repository access**, select only `tune450.github.io`.
2. Under **Repository permissions**, give **Contents: Read and write**. Metadata is included automatically. If you later enable the editorial workflow in `public/admin/config.yml`, also give **Pull requests: Read and write**.
3. Generate the token and copy it while it is shown.
4. Open <https://zyper.pages.dev/admin>, choose **Sign in with Token** (使用访问令牌登录 in a Chinese browser), and paste the token. Enter `tune450.github.io` (or `tune450/tune450.github.io`) as the repository if Sveltia asks for it.

The token is kept in the browser's local storage for the admin origin. Sign out or clear site data when using a shared computer. Never commit a token, paste one into an issue, or send it in a screenshot. A classic token with the `repo` scope also works, but grants broader access than the CMS needs.

### What you can manage

| Task | How |
| --- | --- |
| Write a post | **Blog posts → New Blog post**. Title, description, publish date and body are required; cover tags, draft and pin settings as needed. |
| Edit an existing post | Open **Blog posts**, select an entry, change it and save. Each save records a commit and triggers a rebuild. |
| Delete a post | Use the entry's delete action in the CMS (or remove the file in Git). The old version remains in Git history if you need to restore it. |
| Upload an image | In the Markdown editor use the image button, or open **Media**. New files are committed under `public/images/` and inserted as `![description](/images/file-name.png)`. |

The body opens in **raw Markdown mode** by default; the toolbar can switch to rich-text mode. Raw mode is recommended for math (`$...$`, `$$...$$`), carefully written tables and advanced Markdown, because formatting is under your direct control. Do not type the post title as an H1 again at the top of the body. Use extensionless internal links such as `/blog/writing-with-markdown`.

`updatedDate`, `draft: true` and `pin: true` are optional. A draft remains in the public Git repository and is only hidden from the generated site; it is not private storage. Removing Markdown that references an image does not delete the file under `public/images/`; delete unused uploads separately in **Media**, taking care not to remove the site's brand assets (Z. avatar/favicons, social card and SJTU emblem). The CMS does not expose `heroImage` or `language`; add those front-matter fields manually if needed.

Direct browser editing and local Git edits both target `master`. Do not edit the same entry in two places at once; refresh the CMS and pull locally before continuing, or one set of changes may be rejected or overwritten.

### Optional: switch to “Sign in with GitHub”

Token sign-in works without any backend and is the officially recommended route for a single owner or technical editor. To offer a GitHub OAuth button to non-technical editors, deploy the open-source [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) to your Cloudflare account, register a GitHub App with its callback URL and Contents read/write access, install the app on `tune450.github.io`, and set the worker's `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_DOMAINS` (`zyper.pages.dev,tune450.github.io`) secrets. Then add `base_url: https://your-worker.workers.dev` under `backend` and either remove `auth_methods: [token]` or list both `oauth` and `token`. Those GitHub App credentials are account-level secrets and must not be committed. The newer Sveltia CMS Additions worker is another option if you need roles or non-GitHub sign-in.

## Make it yours

| What to change | Where |
| --- | --- |
| Site title, author, description, menus, GitHub / RSS links | `src/site.config.ts` |
| Production URL, fonts, Markdown extensions, integrations | `astro.config.ts` |
| Avatar (home page and footer) | `src/assets/avatar.png` |
| Social card (1200×630) | `public/images/social-card.png` |
| Browser favicons | `public/favicon/` |
| About page introduction | `src/pages/about/index.astro` |
| Home page “About” summary, Education entry and meta description | `src/pages/index.astro` |
| English interface copy | Components under `src/components/theme/` and `src/components/` |
| Footer motto, green dot and contact icon | `src/components/theme/Footer.astro` |
| Email address and social links | `src/site.config.ts` |
| Translations of post dates, reading time and length | `src/libs/utils.ts`, `src/components/PostPreview.astro` |

The `Z.` avatar, social card and favicons are generated brand assets for Zyper, not a personal photo. Both sample posts are placeholders. `scripts/generate-brand-assets.mjs` recreates those assets (`npm run generate:assets` from the project root); it is a maintenance helper, not a runtime dependency.

The red Shanghai Jiao Tong University emblem in `public/images/sjtu-emblem.png` is cropped from the standard colored emblem published in the university's official [Visual Identity System](https://vi.sjtu.edu.cn/index.php/articles/base/1). It appears on the homepage Education card, which links to the official university site; the title, degree and dates are editable in `src/pages/index.astro`.

`site` defaults to the primary domain `https://zyper.pages.dev`. The GitHub link and the About page point to the real account `https://github.com/tune450`. To build for another URL temporarily, set `SITE_URL` in the build environment.

## Deployment and publishing

### Primary: Cloudflare Pages

The primary site is <https://zyper.pages.dev/>. The Cloudflare Pages project is named `zyper` and is connected to the GitHub repository [tune450/tune450.github.io](https://github.com/tune450/tune450.github.io):

- Production branch: `master` (the repository root is the Astro project root)
- Build command: `npm run build`
- Output directory: `dist`
- Build environment variable: `NODE_VERSION=22`

### How a publish synchronizes both sites

A push to `master` triggers `.github/workflows/deploy.yml` on GitHub Actions:

1. **build** installs dependencies with `npm ci`, runs the production build, and uploads `dist`.
2. **deploy** publishes the artifact to the GitHub Pages mirror at <https://tune450.github.io/>.
3. **cloudflare** (after `build`) sends an empty `POST` request to the Cloudflare Pages Deploy Hook. Cloudflare then pulls the latest `master` commit and builds and publishes the primary site with its own Git integration.

The complete Deploy Hook URL is a credential. It belongs in the GitHub repository's Actions secret `CLOUDFLARE_DEPLOY_HOOK` and is read only by the last job of the workflow. Do not commit it to the workflow, source or README. No Cloudflare account password or API token is needed in the repository. Pages, RSS, sitemap and the Pagefind search index are generated during each build; since `site` is `https://zyper.pages.dev`, canonical, Open Graph, RSS and sitemap URLs use the primary domain.

**One-time setup (already completed for this repository):** in the Cloudflare dashboard go to **Workers & Pages → zyper → Settings → Builds & deployments → Deploy hooks**, create a hook for `master`, then add its URL in GitHub under **Settings → Secrets and variables → Actions → New repository secret** with the exact name `CLOUDFLARE_DEPLOY_HOOK`. The secret is configured here, and a production `deploy_hook` deployment was triggered and verified on December 17, 2026. If the secret is ever missing, the `cloudflare` job fails loudly with `Missing repository secret CLOUDFLARE_DEPLOY_HOOK; zyper.pages.dev was not triggered.` rather than silently skipping the primary site. Without it, the GitHub Pages mirror still updates on push, while the Cloudflare site must be deployed separately (for example with `npx wrangler pages deploy dist --project-name zyper --branch master` from the project root after authentication).

### Backup mirror: GitHub Pages

The same push deploys the backup at <https://tune450.github.io/>. Both sites use the same source. Canonical, RSS and sitemap links in the backup point to the primary domain. If only one publishing channel is wanted, the workflow or the GitHub Pages target can be removed; keeping the mirror gives an independent copy and a fallback.

### Publishing an update

```bash
git add .
git commit -m "Update site content"
git push
```

After a successful run, see <https://zyper.pages.dev/> (allow a short time for the CDN to update). Cloudflare deployment history is under **Workers & Pages → zyper → Deployments**; GitHub Actions history is under the repository's **Actions → Deploy to GitHub Pages**, where a backup deployment can also be started manually.

### Migration and cost notes

- Cloudflare's production branch, `NODE_VERSION` and Deploy Hook live in the Pages project, not in the repo. Moving accounts or recreating the project means creating the project and hook again and updating the GitHub secret `CLOUDFLARE_DEPLOY_HOOK`; `astro.config.ts` does not need to change.
- The workflow assumes the repository root is the Astro root. GitHub Actions use Node 22, `npm ci`, `npm run build`, `actions/upload-pages-artifact` and `actions/deploy-pages`. The `cloudflare` job only reads the Deploy Hook secret. The two publishing jobs both depend only on `build` and do not wait on each other. Workflow permissions are `contents: read`, `pages: write` and `id-token: write`.
- `zyper.pages.dev` is the free platform subdomain determined by the Pages project name; no custom domain, server, database or backend fees are involved. A future custom domain would need DNS configuration in Cloudflare Pages and a matching `site` in `astro.config.ts`.
- Renaming the project changes the `pages.dev` hostname, so the domain in `astro.config.ts`, any `SITE_URL` override, and brand references would need to be updated together.

## Project structure

```text
tune450.github.io/
├─ src/
│  ├─ content/blog/          Markdown posts
│  ├─ pages/                 Home, blog, archives, tags, search, about, 404
│  ├─ components/theme/      Customized theme components (English interface)
│  ├─ plugins/               Heading anchors, code block and KaTeX extensions
│  ├─ assets/avatar.png      Avatar
│  ├─ site.config.ts         Site identity and feature switches
│  └─ content.config.ts      Post frontmatter validation
├─ public/                   Favicons, social card, static images
│  └─ admin/                 Sveltia CMS page and config (noindex)
├─ docs/screenshots/         README previews (English build)
├─ scripts/                  Brand asset generation and repo helpers
├─ astro.config.ts           URL, fonts, Markdown, theme integrations
├─ .github/workflows/deploy.yml
└─ package.json
```

## Verified behavior and known boundaries

- `npm run build` passes its Astro type checks and produces 12 pages plus the static `/admin` entry, including the Pagefind index, RSS and sitemap.
- The Sveltia admin was loaded from the production build at `/admin` and exercised with a token that has access to `tune450/tune450.github.io`: sign-in succeeded, both existing posts appeared in the **Blog posts** collection, and opening **Writing with Markdown** restored its title, description, publish date, tags, draft/pin switches and raw Markdown body, including the math and code sample. No page exceptions or denied asset requests occurred. No test commit was saved from the CMS, so as not to leave test content in the publishing history.
- After publishing, `/admin/` is live on both <https://zyper.pages.dev/admin/> and the GitHub Pages mirror (the extensionless `/admin` redirects there). The deployed HTML/configuration match the source, and token sign-in on the primary site listed both posts without script or CORS errors.
- Production URLs in the generated HTML/RSS/sitemap use `https://zyper.pages.dev` for canonical, `og:url` and `og:image`. Only the real GitHub account name `tune450` keeps the old handle.
- Verified in a headless Edge browser at desktop widths and a 390px mobile viewport, in light and dark themes, with no horizontal overflow and no page script exceptions.
- Verified the homepage Education card at 1440px and 390px in both themes: the English SJTU entry is readable, links to `https://www.sjtu.edu.cn/`, and the 512px emblem loads with no broken images.
- Verified the footer in light and dark themes at 1440px and a 390px viewport: the motto is fully visible beside its green dot, the pulse animation runs, and the icon row is right-aligned on desktop and centered on mobile. The envelope icon links to `mailto:taozijun@sjtu.edu.cn`. With `prefers-reduced-motion: reduce`, the pulse animation is disabled while the solid green dot remains.
- Verified English search: typing `Zyper` returns **Hello, World** and **About**; the search filter labels and tag values (`guide`, `markdown`, `notes`) are English.
- The build may print an upstream deprecation notice for Astro's `markdown.remarkPlugins` / `markdown.rehypePlugins` options. It comes from the theme's compatibility layer and does not affect the output.
- Search is a client-side static index: rebuild after editing posts to refresh results.
- `LICENSE` keeps the upstream Astro Theme Pure Apache-2.0 license. You may add your own content license separately.
