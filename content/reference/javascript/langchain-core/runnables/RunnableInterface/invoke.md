---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/invoke
descriptionZh: 为单个输入执行一次 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableInterface/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L32
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `@langchain/core/runnables` 方法。自 v1.4 起提供。

为单个输入执行一次 Runnable。

调用是异步的。使用 `options` 可以为本次运行提供标签、元数据或其他配置。

## 签名 {#signature}

```typescript
invoke(input: RunInput, options?: Partial<CallOptions>): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。本次调用的输入。必填。

### `options` {#options}

类型：`Partial<CallOptions>`。可选。本次调用的配置。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为本次调用的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L32)
