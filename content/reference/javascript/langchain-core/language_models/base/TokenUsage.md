---
title: TokenUsage
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/TokenUsage
descriptionZh: "LLM 调用返回 token 用量时共用的接口。"
status: translated
qualifiedName: "@langchain/core/language_models/base/TokenUsage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L742
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# TokenUsage

> `@langchain/core/language_models/base` 中的接口。自 v1.4 起提供。

LLM 调用返回 token 用量时共用的接口。

## 签名 {#signature}

```typescript
interface TokenUsage
```

## 属性 {#properties}

### `completionTokens` {#member-completionTokens-0}

类型：`number`。

### `promptTokens` {#member-promptTokens-1}

类型：`number`。

### `totalTokens` {#member-totalTokens-2}

类型：`number`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L742)
