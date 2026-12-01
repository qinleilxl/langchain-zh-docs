---
title: asTool
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/asTool
descriptionZh: 把 Runnable 转换为可以作为工具调用的对象。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/asTool"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1251
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# asTool

> `RunnableToolLike` 继承的 [`Runnable.asTool`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/asTool) 方法。自 v1.4 起提供。

把 Runnable 转换为可以作为工具调用的对象。

返回的新工具包含原 Runnable、名称、描述以及输入 schema。以下签名来自固定源码，其中类型参数 `T` 受 `RunInput` 约束，官方页面省略了此约束。

## 签名 {#signature}

```typescript
asTool<T extends InferInteropZodOutput<RunInput> = InferInteropZodOutput<RunInput>>(fields: {
  name?: string;
  description?: string;
  schema: InteropZodType<T>;
}): RunnableToolLike<InteropZodType<T | ToolCall>, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`object`。必填的工具设置。

- `name`：可选的工具名，默认取 Runnable 的名称。
- `description`：可选的工具描述，未提供时取 Zod schema 中的描述；两者都没有时为 `undefined`。
- `schema`：必填。用于工具输入的 Zod 兼容 schema，其类型由 Runnable 的输入类型推导。

## 返回值 {#returns}

`RunnableToolLike<InteropZodType<T | ToolCall>, RunOutput>`。返回封装了该 Runnable 的 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1251)
