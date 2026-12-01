---
title: RunnableIOSchema
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableIOSchema
descriptionZh: 描述 Runnable 的输入或输出 schema。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableIOSchema"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L12
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RunnableIOSchema

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

描述 Runnable 的输入或输出 schema。

## 签名 {#signature}

```typescript
type RunnableIOSchema = {
  name?: string;
  schema: InteropZodType;
};
```

## 属性 {#properties}

### `name` {#member-name-0}

类型：`string`。可选的 schema 名称。

### `schema` {#member-schema-1}

类型：`InteropZodType`。输入或输出所用的 Zod 兼容 schema。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L12)
