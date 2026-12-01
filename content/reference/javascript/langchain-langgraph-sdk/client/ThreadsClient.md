---
title: ThreadsClient
kind: class
source: https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient
descriptionZh: 通过 `Client.threads` 管理线程、读取及更新状态、查询检查点历史，以及加入线程级事件流。
status: translated
qualifiedName: @langchain/langgraph-sdk/ThreadsClient
version: 2.0.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/src/client.ts#L935
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/LICENSE
---

# ThreadsClient

> `@langchain/langgraph-sdk`

通过 `Client.threads` 管理线程、读取及更新状态、查询检查点历史，以及加入线程级事件流。

## 签名 {#signature}

```javascript
class ThreadsClient
```

## 继承 {#extends}

- `BaseClient`

## 构造函数 {#constructors}

- [`constructor()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/constructor)

## 属性 {#properties}

- `apiUrl`
- `asyncCaller`
- `defaultHeaders`
- `onRequest`
- `timeoutMs`

## 方法 {#methods}

- [`copy()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/copy)
- [`count()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/count)
- [`create()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/create)
- [`delete()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/delete)
- [`fetch()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/fetch)
- [`get()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/get)
- [`getHistory()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/getHistory)
- [`getState()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/getState)
- [`joinStream()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/joinStream)
- [`patchState()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/patchState)
- [`prepareFetchOptions()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/prepareFetchOptions)
- [`search()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/search)
- [`streamWithRetry()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/streamWithRetry)
- [`update()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/update)
- [`updateState()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient/updateState)
