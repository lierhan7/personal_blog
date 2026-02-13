# TechBlog - 技术感个人博客

基于 **Astro 5** 搭建的现代技术博客，采用深色科技主题设计。

## 技术栈

- **框架**: [Astro 5](https://astro.build) — 内容优先的 Web 框架
- **样式**: [Tailwind CSS](https://tailwindcss.com) — 原子化 CSS 框架
- **内容**: Content Collections + MDX — 类型安全的内容管理
- **语言**: TypeScript — 全类型覆盖
- **特性**: View Transitions API — 原生页面过渡动画

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
src/
├── blog/             # Markdown/MDX 博客文章
├── components/       # Astro 组件
│   ├── Header.astro
│   ├── Footer.astro
│   └── PostCard.astro
├── layouts/          # 页面布局
│   ├── BaseLayout.astro
│   └── PostLayout.astro
├── pages/            # 页面路由
│   ├── index.astro
│   ├── about.astro
│   ├── 404.astro
│   └── blog/
│       ├── index.astro
│       └── [...slug].astro
├── styles/
│   └── global.css    # 全局样式
└── content.config.ts # 内容集合定义
```

## 添加文章

在 `src/blog/` 目录下创建 `.md` 或 `.mdx` 文件：

```markdown
---
title: "文章标题"
description: "文章描述"
pubDate: 2026-02-11
tags: ["标签1", "标签2"]
---

文章正文内容...
```

## 设计特点

- 深色科技主题 (Dark Cyber Theme)
- 玻璃态卡片效果 (Glassmorphism)
- Cyan/Purple 渐变配色
- 网格背景纹理
- 平滑页面过渡
- 响应式设计
- 代码块语法高亮
