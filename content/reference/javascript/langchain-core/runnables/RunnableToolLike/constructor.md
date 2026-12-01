---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike/constructor
descriptionZh: "用名称和输入模式将 Runnable 包装成可调用的工具。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableToolLike/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3495
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 的构造函数。自 v1.4 起提供。

用名称和输入模式将 Runnable 包装成可调用的工具。

## 签名 {#signature}

```typescript
new <
  RunInput extends InteropZodType = InteropZodType,
  RunOutput = unknown,
>(fields: RunnableToolLikeArgs<RunInput, RunOutput>) => RunnableToolLike<RunInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`RunnableToolLikeArgs<RunInput, RunOutput>`。必填。类型见 [`RunnableToolLikeArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLikeArgs)。

- `bound`：处理解析后的输入的底层 Runnable。
- `name` 和 `schema`：工具名称以及输入的 Zod 模式。接收 `ToolCall` 时，包装器先用该模式解析其 `args`。
- `description`、`config`（可选）：工具说明和运行配置。未指定配置时使用空对象。

## 返回值 {#returns}

`RunnableToolLike<RunInput, RunOutput>`。新建的 [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike) 实例。

## 相关类型 {#related-types}

- [`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3495)
