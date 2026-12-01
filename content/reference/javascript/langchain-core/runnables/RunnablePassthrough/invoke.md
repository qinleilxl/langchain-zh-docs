---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough/invoke
descriptionZh: 按此 Runnable 的实现执行一次调用。
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePassthrough/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L65
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `RunnablePassthrough` 的方法。自 v1.4 起提供。

按此 Runnable 的实现执行一次调用。

原样返回输入。如果设置了 `func`，先等待该函数运行完成。

## 签名 {#signature}

```typescript
invoke(input: RunInput, options?: Partial<RunnableConfig<Record<string, any>>>): Promise<RunInput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。传给当前 Runnable 的输入。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。本次运行的配置。

## 返回值 {#returns}

`Promise<RunInput>`。解析为调用的结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L65)
