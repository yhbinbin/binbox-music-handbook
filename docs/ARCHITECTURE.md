# 技术架构

Astro 静态生成页面，MDX 和 Content Collections 管理知识内容，React islands 仅用于需要交互的组件。TypeScript 使用 Astro strict 配置。CSS Variables 提供主题和音乐可视化 token；简单图形使用 SVG。

## 边界

- `src/content/`：文章；`src/content.config.ts` 校验元数据。
- `src/lib/content/`：分类和内容查询；`src/pages/`：路由；`src/layouts/`：页面骨架。
- `src/components/music/`：与文章无关的音乐组件；`src/styles/`：全局设计 token。
- URL 使用内容集合的文件路径，例如 `synthesis/adsr-envelope`；元数据 `id` 是供 `relatedArticles` 引用的稳定标识，必须全局唯一。

没有后端、数据库、SSR 或全局状态库。未来音频引擎、调度、音乐数据与 UI 应分离；音频必须由用户操作触发，处理 AudioContext 生命周期。PWA、桌面封装、PDF.js、Pagefind、VexFlow 和音频库均为未来选项，按实际需求引入。

## 依赖风险

当前 Astro 的 SVG 优化链间接依赖 `css-what`，`npm audit` 报告中等风险（GHSA-4x64-245j-54h4、GHSA-2xp8-p559-r942、GHSA-9j36-46c5-8qff），上游尚无兼容修复。构建仅处理可信的本地项目内容，不要将不受信任的 SVG/CSS 输入交给构建过程；升级时复查。
