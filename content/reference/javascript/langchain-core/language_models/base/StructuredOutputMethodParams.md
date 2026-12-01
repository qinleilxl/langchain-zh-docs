---
title: StructuredOutputMethodParams
kind: type
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodParams
descriptionZh: "旧版结构化输出参数。此类型已弃用，请改用 StructuredOutputMethodOptions。"
status: translated
qualifiedName: "@langchain/core/language_models/base/StructuredOutputMethodParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L389
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StructuredOutputMethodParams

> `@langchain/core/language_models/base` 中的类型别名。自 v1.4 起提供。

旧版结构化输出参数。此类型已弃用，请改用 StructuredOutputMethodOptions。

## 签名 {#signature}

```typescript
StructuredOutputMethodParams
```

## 属性 {#properties}

### `includeRaw` {#member-includeRaw-0}

类型：`IncludeRaw`。

### `method` {#member-method-1}

类型：`"functionCalling" | "jsonMode"`。

### `name` {#member-name-2}

类型：`string`。

### `schema` {#member-schema-3}

类型：`InteropZodType<RunOutput> | Record<string, any>`。

已弃用，请把模式作为第一个参数传入。

## 弃用 {#deprecated}

请改用 [`StructuredOutputMethodOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodOptions)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L389)
