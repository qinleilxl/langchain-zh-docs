---
title: Standard
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Standard
descriptionZh: 汇集 LangChain 定义的标准内容块类型。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Standard"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L163
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Standard

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集 LangChain 定义的标准内容块类型。

包括文本、推理、拒绝、承载提供商数据的 `NonStandard` 块，以及 [`ContentBlock.Tools.Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/Standard) 和 [`ContentBlock.Multimodal.Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Standard) 中的块。可通过 `type` 缩小联合类型。

## 签名 {#signature}

```typescript
export type Standard =
  | Text
  | Reasoning
  | Refusal
  | NonStandard
  | Tools.Standard
  | Multimodal.Standard;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L163)
