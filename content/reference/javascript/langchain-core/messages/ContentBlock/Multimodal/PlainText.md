---
title: PlainText
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/PlainText
descriptionZh: 表示作为多模态数据处理的纯文本文件或文档。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/PlainText"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L90
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# PlainText

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示作为多模态数据处理的纯文本文件或文档。

在 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 的基础上支持文本、标题和上下文。普通的对话正文通常使用 [`ContentBlock.Text`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Text)；需要携带文件信息时可使用此块。

## 签名 {#signature}

```typescript
export type PlainText = Data & {
  readonly type: "text-plain";
  text?: string;
  title?: string;
  context?: string;
};
```

## 属性 {#properties}

### `type` {#field-type}

类型：`"text-plain"`。必填，只读。此内容块的类型标记。

### `text` {#field-text}

类型：`string`。可选。纯文本内容；如果已使用 Base64 编码的数据，可以省略。

### `title` {#field-title}

类型：`string`。可选。文件标题，例如文档名称。

### `context` {#field-context}

类型：`string`。可选。帮助理解文本的描述或摘要。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L90)
