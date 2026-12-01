---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/constructor
descriptionZh: "创建在主 Runnable 失败时按顺序尝试备用项的包装器。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2974
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks) 的构造函数。自 v1.4 起提供。

创建在主 Runnable 失败时按顺序尝试备用项的包装器。

## 签名 {#signature}

```typescript
new <RunInput, RunOutput>(fields: {
  runnable: Runnable<RunInput, RunOutput>;
  fallbacks: Runnable<RunInput, RunOutput>[];
}) => RunnableWithFallbacks<RunInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。需要提供主 Runnable 和备用列表。

- `runnable`：优先调用的 Runnable。
- `fallbacks`：依次尝试的备用 Runnable。各项接收相同类型的输入，并返回相同类型的输出。

## 返回值 {#returns}

`RunnableWithFallbacks<RunInput, RunOutput>`。新建的 [`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2974)
