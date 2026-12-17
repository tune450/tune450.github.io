---
title: 用 Markdown 写作
description: 这是一个 Markdown 排版示例，展示标题、列表、表格、代码块、引用和数学公式。
publishDate: 2026-12-16
tags:
  - 指南
  - Markdown
---

这篇文章是一个排版示例，也是一份简短的写作速查。发布新文章时，在 `src/content/blog/` 下新建一个 `.md` 文件即可。

## 文字样式

可以写**粗体**、*斜体*、~~删除线~~、`行内代码`，以及[外部链接](https://docs.astro.build/)和站内链接（例如 [关于](/about)）。

## 列表与引用

1. 第一步：写 Markdown
2. 第二步：提交到 Git 仓库
3. 第三步：等待自动部署

无序列表：

- 记录学习笔记
- 整理项目复盘
- 写下日常思考

> 写作是把思考变清晰的过程。

## 表格

| 元素 | Markdown 写法 | 效果 |
| --- | --- | --- |
| 标题 | `## 小标题` | 生成二级标题 |
| 加粗 | `**文字**` | **文字** |
| 代码 | `` `code` `` | `code` |

## 代码块

```ts
type Post = {
  title: string
  description: string
  publishDate: string
  tags?: string[]
}

const post: Post = {
  title: '用 Markdown 写作',
  description: '一个排版示例。',
  publishDate: '2026-12-16',
  tags: ['指南', 'Markdown']
}

console.log(`已发布：${post.title}`)
```

## 数学公式

行内公式：$E = mc^2$

独立公式：

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

## 图片

需要配图时，把图片放到 `public/images/`，再用 `![图片描述](/images/文件名.png)` 引用即可。

---

祝写作愉快。
