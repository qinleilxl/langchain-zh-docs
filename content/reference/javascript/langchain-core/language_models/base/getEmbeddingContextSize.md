---
title: getEmbeddingContextSize
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/getEmbeddingContextSize
descriptionZh: "获取指定嵌入模型的上下文长度。"
status: translated
qualifiedName: "@langchain/core/language_models/base/getEmbeddingContextSize"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L61
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getEmbeddingContextSize

> `@langchain/core/language_models/base` 中的函数。自 v1.4 起提供。

获取指定嵌入模型的上下文长度。

## 签名 {#signature}

```typescript
getEmbeddingContextSize(modelName?: string): number
```

官网渲染的签名没有显示 `?`，但源文件与 Markdown 导出均将 `modelName` 标为可选。

## 参数 {#parameters}

### `modelName` {#modelName}

类型：`string`。可选。嵌入模型名称。

## 返回值 {#returns}

`number`。该版本中，`text-embedding-ada-002` 返回 8191，其他情况返回 2046。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L61)
