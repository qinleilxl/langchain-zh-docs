---
title: BaseLangChainParams
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams
descriptionZh: "语言模型、链和工具共用的初始化选项。"
status: translated
qualifiedName: "@langchain/core/language_models/base/BaseLangChainParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L230
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseLangChainParams

> `@langchain/core/language_models/base` 中的接口。自 v1.4 起提供。

语言模型、链和工具共用的初始化选项。

## 签名 {#signature}

```typescript
interface BaseLangChainParams
```

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。

本次调用及其子调用的回调，例如在链中调用 LLM。标签会传给所有回调，元数据会传给 `handle*Start` 回调。

### `metadata` {#member-metadata-1}

类型：`Record<string, unknown>`。

本次调用及其子调用的元数据，例如在链中调用 LLM。键应为字符串，值应可序列化为 JSON。

### `tags` {#member-tags-2}

类型：`string[]`。

本次调用及其子调用的标签，例如在链中调用 LLM。可用来筛选调用。

### `verbose` {#member-verbose-3}

类型：`boolean`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L230)
