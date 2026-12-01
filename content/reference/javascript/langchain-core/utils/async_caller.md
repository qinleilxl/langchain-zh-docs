---
title: utils/async_caller
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/async_caller
descriptionZh: "为异步调用提供并发限制、失败重试和限流处理。"
status: translated
qualifiedName: "@langchain/core/utils/async_caller"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/async_caller.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`AsyncCaller` 可为可能遇到限流或网络故障的外部调用统一应用并发和重试设置。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/async_caller";
```

## 函数 {#functions}

### [`classifyRateLimitError`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/classifyRateLimitError) {#member-classifyRateLimitError-0}

给 HTTP 429 错误分类，区分配额耗尽、可按提示等待重试和暂时容量受限。非 429 错误返回 `undefined`。

### [`parseRetryAfterMs`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/parseRetryAfterMs) {#member-parseRetryAfterMs-1}

将 `Retry-After` 的秒数或日期转换为等待的毫秒数。过去的日期返回 `0`，无法解析时返回 `undefined`。

## 类 {#classes}

### [`AsyncCaller`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCaller) {#member-AsyncCaller-0}

以并发控制和重试逻辑执行异步调用，适合可能限流、受网络故障影响或执行开销较大的外部请求。`maxConcurrency` 默认为 `Infinity`，即不限制并发。`maxRetries` 默认为 `6`，即一次调用最多重试六次，重试之间使用指数退避。

## 接口 {#interfaces}

### [`AsyncCallerCallOptions`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerCallOptions) {#member-AsyncCallerCallOptions-0}

单次调用参数，可传入 `AbortSignal` 和 `maxRetries`。

### [`AsyncCallerParams`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams) {#member-AsyncCallerParams-1}

`AsyncCaller` 的构造参数，可设置最大并发数、最大重试次数和失败时调用的自定义处理器。

## 类型别名 {#type-aliases}

### [`FailedAttemptHandler`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/FailedAttemptHandler) {#member-FailedAttemptHandler-0}

失败回调的类型。回调接收原始错误对象；如果错误不能重试，处理器应抛出错误。
