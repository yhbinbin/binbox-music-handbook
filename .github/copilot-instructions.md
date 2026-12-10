# 项目约束

- 这是内容优先、local-first 的个人音乐百科，不是 DAW 或商业平台。未经明确需求不要添加后端、账户、数据库或未使用的依赖。
- 内容使用 Astro Content Collections 和 Markdown/MDX；页面从集合读取内容，音乐组件与文章分离。
- 使用 TypeScript strict、语义化 HTML、可访问的键盘交互、响应式布局和 `src/styles/global.css` 中的主题变量。简单图形优先 SVG。
- 音乐数据单位遵循 `docs/CONTENT-GUIDE.md`；保持数据可序列化，分离音频、调度和 UI。音频只能由用户主动触发，并管理 AudioContext 生命周期。
- 不编造资料或历史事实；区分事实、推断、待验证内容和个人实践。不提交私有 PDF、音频、个人资料或未经授权的素材。
- 保持改动小而可维护；运行 `npm run check`、`npm run lint` 和 `npm run build`。组件 API、内容格式或架构变化时同步更新相关文档。
