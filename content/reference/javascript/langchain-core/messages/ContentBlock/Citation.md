---
title: Citation
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Citation
descriptionZh: 为消息文本中的文档引用提供注释。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Citation"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L32
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Citation

> `@langchain/core/messages` 接口。自 v1.4 起提供。

为消息文本中的文档引用提供注释。

可将这种注释放进 [`ContentBlock.Text`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Text) 的 `annotations`。文本位置与来源信息都可按需填写。

## 签名 {#signature}

```typescript
export interface Citation {
  readonly type: "citation";
  source?: string;
  url?: string;
  title?: string;
  startIndex?: number;
  endIndex?: number;
  citedText?: string;
}
```

## 属性 {#properties}

### `citedText` {#member-citedText-0}

类型：`string`。可选。从来源文档摘录的原文。

### `endIndex` {#member-endIndex-1}

类型：`number`。可选。此注释在响应文本中适用范围的结束索引。

### `source` {#member-source-2}

类型：`string`。可选。引用来源的类型。

### `startIndex` {#member-startIndex-3}

类型：`number`。可选。此注释在响应文本中适用范围的起始索引。

### `title` {#member-title-4}

类型：`string`。可选。来源文档的标题，例如网页标题或论文标题。

### `type` {#member-type-5}

类型：`"citation"`。必填，只读。此内容块的类型标记。

### `url` {#member-url-6}

类型：`string`。可选。来源文档的 URL。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L32)
