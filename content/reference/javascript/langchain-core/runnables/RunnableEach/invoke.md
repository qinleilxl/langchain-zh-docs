---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach/invoke
descriptionZh: 按此 Runnable 的实现执行一次调用。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableEach/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1646
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `RunnableEach` 的方法。自 v1.4 起提供。

按此 Runnable 的实现执行一次调用。

使用指定的输入和配置执行 Runnable。对输入数组中的每一项调用底层 Runnable，并按原顺序返回各项结果。

## 签名 {#signature}

```typescript
invoke(inputs: RunInputItem[], config?: Partial<CallOptions>): Promise<RunOutputItem[]>
```

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`RunInputItem[]`。必填。一组待处理的输入。

### `config` {#config}

类型：`Partial<CallOptions>`。可选。本次运行的配置。

## 返回值 {#returns}

`Promise<RunOutputItem[]>`。解析为调用的结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1646)
