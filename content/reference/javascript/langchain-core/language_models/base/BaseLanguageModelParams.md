---
title: BaseLanguageModelParams
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelParams
descriptionZh: "语言模型构造参数的基础接口。BaseLanguageModel 的子类应让构造函数接收扩展此接口的参数。"
status: translated
qualifiedName: "@langchain/core/language_models/base/BaseLanguageModelParams"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L292
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseLanguageModelParams

> `@langchain/core/language_models/base` 中的接口。自 v1.4 起提供。

语言模型构造参数的基础接口。BaseLanguageModel 的子类应让构造函数接收扩展此接口的参数。

## 签名 {#signature}

```typescript
interface BaseLanguageModelParams
```

## 基类 {#bases}

- [`AsyncCallerParams`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams)
- [`BaseLangChainParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams)

## 属性 {#properties}

### `cache` {#member-cache-0}

类型：`boolean | BaseCache<Generation[]>`。

### `callbacks` {#member-callbacks-1}

类型：`Callbacks`。

### `maxConcurrency` {#member-maxConcurrency-2}

类型：`number`。

允许同时进行的最大调用数。默认为 `Infinity`，即不限制。

### `maxRetries` {#member-maxRetries-3}

类型：`number`。

单次调用的最大重试次数，重试间隔采用指数退避。默认为 6。

### `metadata` {#member-metadata-4}

类型：`Record<string, unknown>`。

### `onFailedAttempt` {#member-onFailedAttempt-5}

类型：`FailedAttemptHandler`。

处理调用失败的自定义函数。它接收原始错误对象；若该错误不可重试，处理函数本身应抛出错误。

### `tags` {#member-tags-6}

类型：`string[]`。

### `verbose` {#member-verbose-7}

类型：`boolean`。

### `callbackManager` {#member-callbackManager-8}

类型：`CallbackManager`。

已弃用，请改用 `callbacks`。

## 继承自 [`AsyncCallerParams`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams) {#inherited-from-AsyncCallerParams}

### 属性

- [`maxConcurrency`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams/maxConcurrency)：`number`。允许同时进行的最大调用数。默认为 `Infinity`，即不限制。
- [`maxRetries`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams/maxRetries)：`number`。单次调用的最大重试次数，重试间隔采用指数退避。默认为 6。
- [`onFailedAttempt`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams/onFailedAttempt)：`FailedAttemptHandler`。处理调用失败的自定义函数。它接收原始错误对象；若该错误不可重试，处理函数本身应抛出错误。

## 继承自 [`BaseLangChainParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams) {#inherited-from-BaseLangChainParams}

### 属性

- [`callbacks`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/callbacks)：`Callbacks`。
- [`metadata`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/metadata)：`Record<string, unknown>`。
- [`tags`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/tags)：`string[]`。
- [`verbose`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams/verbose)：`boolean`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L292)
