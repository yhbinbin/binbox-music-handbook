# Binbox Music Handbook

交互式个人音乐制作百科：以本地 Markdown/MDX 内容为核心，用可复用的可视化组件辅助学习与实践。项目不是 DAW，也不提供账户、服务器或社区功能。

## 开始使用

需要 Node.js >= 22.23.4 和 npm >= 9.6.5。

```sh
npm ci
npm run dev
npm run check
npm run lint
npm run build
npm run preview
```

开发服务器地址由命令行输出；生产构建为 `dist/` 中的静态文件。`npm run format` 可格式化项目。请勿自动部署。

## 内容与组件

文章存放在 `src/content/`，遵循 [内容规范](docs/CONTENT-GUIDE.md)。示例文章为《ADSR 包络发生器基础》；`/lab/` 展示现有组件。分类和文章列表由内容集合生成，而不是写死在页面中。

- [产品定位](docs/PRODUCT.md)
- [技术架构](docs/ARCHITECTURE.md)
- [设计系统](docs/DESIGN-SYSTEM.md)
- [内容规范](docs/CONTENT-GUIDE.md)
- [组件规范](docs/COMPONENTS.md)
- [路线图](docs/ROADMAP.md)

私有音频、PDF 和个人资料不应提交；只使用有权使用的素材。
