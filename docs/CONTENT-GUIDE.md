# 内容规范

使用 Markdown 或 MDX，在 `src/content/<category>/` 中按主题组织文件。文件路径决定文章 URL；更改路径会改变 URL。Frontmatter 由 Content Collections 校验：

```yaml
id: unique-stable-id
title: 中文标题
titleEn: English title
description: 简短说明
category: synthesis
tags: [Envelope]
difficulty: beginner # beginner | intermediate | advanced
createdAt: 2026-12-10
updatedAt: 2026-12-10
relatedArticles: [] # 其他文章的元数据 id，不是文件路径
status: draft # draft | published
sources: [] # 例如 { title: "资料标题", url: "https://example.com", note: "页码或说明" }
```

`id` 必须全局唯一且稳定；草稿不会生成公开页面。`category` 必须是分类索引中的 ID。日期使用 ISO 格式。设备文章可选 `instrument` 对象：`brand`、`model`、`year`、`synthesisType`、`softwareEmulations` 和 `manual`；引用原版手册时注明合法来源和页码，不提交私有 PDF。相关资料可在正文中关联参数术语及信号流。

历史考证必须区分 **Verified Fact**（可靠来源支持）、**Inference**（推断）、**Unverified**（待考证）和 **Personal Practice**（个人实践）。不编造来源或设备历史；无可靠来源时明确标注，不把推测写成事实。只提交有授权的素材。

## 音乐数据约定

未来组件使用可序列化数据：音高为 MIDI Note Number（整数 0–127，60 = C4），velocity 为 MIDI 整数 0–127；音符起点和长度以 beat 表示，beat 指四分音符，BPM 为每分钟四分音符数。bar 长度由拍号决定；tick 为 MIDI 文件内部单位，每 beat 的 tick 数（PPQ）由文件指定，不能假设固定值。步进索引从 0 开始，步长须显式声明。Envelope 的 attack、decay、release 使用毫秒，sustain 是 0–1 电平。不同组件不得隐式改变这些约定。
