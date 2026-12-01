---
title: isDataContentBlock
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isDataContentBlock
descriptionZh: 判断对象是否符合旧版数据内容块的基本结构。
status: translated
qualifiedName: "@langchain/core/messages/isDataContentBlock"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L157
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isDataContentBlock

检查对象的 `type` 是否为字符串，以及 `source_type` 是否为 `"url"`、`"base64"`、`"text"` 或 `"id"`。此检查不验证对应类型所需的 URL、文本或数据字段。

> **弃用说明：** 此函数已弃用。新代码请使用 [`ContentBlock/Multimodal/Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 表示多模态数据，避免依赖旧版数据内容块格式。

## 签名 {#signature}

```typescript
isDataContentBlock(content_block: object): content_block is DataContentBlock
```

## 参数 {#parameters}

### `content_block` {#content_block}

类型：`object`。必填。要检查的内容块。

## 返回值 {#returns}

`content_block is DataContentBlock`。基本结构满足要求时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L157)
