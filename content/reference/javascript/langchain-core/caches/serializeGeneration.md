---
title: serializeGeneration
kind: function
source: https://reference.langchain.com/javascript/langchain-core/caches/serializeGeneration
descriptionZh: "将模型生成结果转换为可存储记录。"
status: translated
qualifiedName: "@langchain/core/caches/serializeGeneration"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L22
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# serializeGeneration

> `@langchain/core/caches` 函数。上游参考页标注为自 v1.4 起提供。

提取生成结果的文本。若输入也是聊天生成结果，并且带有消息，则调用该消息的 `toDict()` 将其写入记录。

## 签名 {#signature}

```typescript
function serializeGeneration(generation: Generation): StoredGeneration
```

## 参数 {#parameters}

- `generation`（`Generation`）：必填。要保存的生成结果；也可传入符合该类型的 `ChatGeneration`。

## 返回值 {#returns}

`StoredGeneration`，包含生成文本 `text`，有聊天消息时还包含存储格式的 `message`。此函数不会复制 `generationInfo`。

参见 [`deserializeStoredGeneration`](https://reference.langchain.com/javascript/langchain-core/caches/deserializeStoredGeneration)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/caches/index.ts#L22)
