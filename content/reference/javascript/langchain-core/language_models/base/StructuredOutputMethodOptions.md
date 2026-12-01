---
title: StructuredOutputMethodOptions
kind: type
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodOptions
descriptionZh: "配置结构化输出的方法、名称、是否保留原始消息及严格模式。"
status: translated
qualifiedName: "@langchain/core/language_models/base/StructuredOutputMethodOptions"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L379
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StructuredOutputMethodOptions

> `@langchain/core/language_models/base` 中的类型别名。自 v1.4 起提供。

用于配置结构化输出的方法、名称、是否保留原始消息及严格模式。

## 签名 {#signature}

```typescript
StructuredOutputMethodOptions
```

固定版本的源码将 `IncludeRaw` 声明为 `IncludeRaw extends boolean = false`。

## 属性 {#properties}

### `includeRaw` {#member-includeRaw-0}

类型：`IncludeRaw`。可选。

### `method` {#member-method-1}

类型：`"functionCalling" | "jsonMode" | "jsonSchema" | string`。可选。

### `name` {#member-name-2}

类型：`string`。可选。

### `strict` {#member-strict-3}

类型：`boolean`。可选。

是否使用严格模式。目前只有 OpenAI 模型支持。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L379)
