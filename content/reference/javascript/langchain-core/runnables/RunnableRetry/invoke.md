---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry/invoke
descriptionZh: 按此 Runnable 的实现执行一次调用。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableRetry/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1810
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `RunnableRetry` 的方法。自 v1.4 起提供。

按此 Runnable 的实现执行一次调用。

使用指定输入和配置运行底层 Runnable。失败时按重试策略创建下一次尝试所需的配置，重试过程使用运行管理器来记录回调。公开方法不接受运行管理器参数；它由内部回调流程提供。

## 签名 {#signature}

```typescript
invoke(input: RunInput, config?: Partial<CallOptions>): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。传给当前 Runnable 的输入。

### `config` {#config}

类型：`Partial<CallOptions>`。可选。本次运行的配置。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为调用的结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1810)
