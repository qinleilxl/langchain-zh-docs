---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach/constructor
descriptionZh: "创建把同一个 Runnable 应用于数组各项的包装器。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableEach/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1633
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableEach`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach) 的构造函数。自 v1.4 起提供。

创建把同一个 Runnable 应用于数组各项的包装器。

## 签名 {#signature}

```typescript
new <
  RunInputItem,
  RunOutputItem,
  CallOptions extends RunnableConfig,
>(fields: {
  bound: Runnable<RunInputItem, RunOutputItem, CallOptions>;
}) => RunnableEach<RunInputItem, RunOutputItem, CallOptions>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。必须提供 `bound`。

- `bound`：接收单个 `RunInputItem` 并产生单个 `RunOutputItem` 的底层 Runnable。包装后的 Runnable 接收输入数组，按输入顺序返回结果数组。

## 返回值 {#returns}

`RunnableEach<RunInputItem, RunOutputItem, CallOptions>`。新建的 [`RunnableEach`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach) 实例。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1633)
