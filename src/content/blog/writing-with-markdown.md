---
title: Writing with Markdown
description: A Markdown showcase for headings, lists, tables, code blocks, blockquotes, and math.
publishDate: 2026-12-16
tags:
  - Guide
  - Markdown
---

This post is a typography sample and a quick writing reference. To publish a new post, add a new `.md` file under `src/content/blog/`.

## Text Styling

Use **bold**, *italic*, ~~strikethrough~~, `inline code`, and [external links](https://docs.astro.build/) or internal links such as [About](/about).

## Lists and Quotes

1. Step one: Write Markdown.
2. Step two: Commit to Git.
3. Step three: Wait for the site to deploy.

An unordered list:

- Capture learning notes
- Write project retrospectives
- Record everyday reflections

> Writing is the process of making your thinking clearer.

## Tables

| Element | Markdown | Result |
| --- | --- | --- |
| Heading | `## Subheading` | Creates a level-two heading |
| Bold | `**text**` | **text** |
| Code | `` `code` `` | `code` |

## Code Blocks

```ts
type Post = {
  title: string
  description: string
  publishDate: string
  tags?: string[]
}

const post: Post = {
  title: 'Writing with Markdown',
  description: 'A formatting sample.',
  publishDate: '2026-12-16',
  tags: ['Guide', 'Markdown']
}

console.log(`Published: ${post.title}`)
```

## Math

Inline math: $E = mc^2$

Display math:

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

## Images

When you need an image, put it in `public/images/` and reference it with `![Image description](/images/file-name.png)`.

---

Happy writing.
