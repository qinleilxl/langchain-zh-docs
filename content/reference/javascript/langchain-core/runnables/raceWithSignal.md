---
title: raceWithSignal
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/raceWithSignal
descriptionZh: 同时等待 Promise 完成和中止信号触发，以先发生的结果为准。
status: translated
qualifiedName: "@langchain/core/runnables/raceWithSignal"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/signal.ts#L9
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# raceWithSignal

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

同时等待 Promise 和中止信号。如果信号先被中止，返回的 Promise 会以该信号对应的错误拒绝。若未提供信号，则直接采用传入的 Promise。

> **源码说明：** 上游注释另称 Promise 拒绝时会中止信号；固定版本实现并未调用 `AbortController.abort()`。若 Promise 在信号中止前拒绝，会传递原有错误，不会中止调用方的信号。

## 签名 {#signature}

```typescript
raceWithSignal<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T>
```

## 参数 {#parameters}

### `promise` {#promise}

类型：`Promise<T>`。必填。参与竞争的 Promise。

### `signal` {#signal}

类型：`AbortSignal`。可选。中止信号。

## 返回值 {#returns}

`Promise<T>`。返回 Promise 的结果；中止时以对应错误拒绝。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/signal.ts#L9)
