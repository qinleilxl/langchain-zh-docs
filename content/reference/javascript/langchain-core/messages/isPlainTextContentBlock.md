---
title: isPlainTextContentBlock
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isPlainTextContentBlock
descriptionZh: 判断对象是否为旧版纯文本内容块。
status: translated
qualifiedName: "@langchain/core/messages/isPlainTextContentBlock"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L204
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isPlainTextContentBlock

先通过 `isDataContentBlock()` 检查旧版数据内容块的基本结构，再检查 `source_type` 是否为 `"text"`，以及 `text` 是否为字符串。

> **弃用说明：** 此函数已弃用。新代码请使用 [`ContentBlock/Multimodal/Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 表示多模态数据，避免依赖旧版数据内容块格式。

## 签名 {#signature}

```typescript
isPlainTextContentBlock(content_block: object): content_block is PlainTextContentBlock
```

## 参数 {#parameters}

### `content_block` {#content_block}

类型：`object`。必填。要检查的内容块。

## 返回值 {#returns}

`content_block is PlainTextContentBlock`。两项检查都通过时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L204)
