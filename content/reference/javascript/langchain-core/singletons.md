---
title: singletons
kind: module
source: https://reference.langchain.com/javascript/langchain-core/singletons
descriptionZh: "共享的异步本地存储提供程序、接口及回退实现。"
status: translated
qualifiedName: "@langchain/core/singletons"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/singletons/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

存储提供程序在 LangChain 组件之间共享当前异步运行的上下文。不能使用完整实现时，也可以使用占位实现。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/singletons";
```

## 类 {#classes}

### [`MockAsyncLocalStorage`](https://reference.langchain.com/javascript/langchain-core/singletons/MockAsyncLocalStorage) {#member-MockAsyncLocalStorage-0}

异步本地存储的占位实现。

## 接口 {#interfaces}

### [`AsyncLocalStorageInterface`](https://reference.langchain.com/javascript/langchain-core/singletons/AsyncLocalStorageInterface) {#member-AsyncLocalStorageInterface-0}

声明异步本地存储使用的接口。

## 变量 {#variables}

### `_CONTEXT_VARIABLES_KEY` {#member-_CONTEXT_VARIABLES_KEY-0}

用于标识异步上下文变量集合的内部键。

### `AsyncLocalStorageProviderSingleton` {#member-AsyncLocalStorageProviderSingleton-1}

共享的异步本地存储提供程序实例。
