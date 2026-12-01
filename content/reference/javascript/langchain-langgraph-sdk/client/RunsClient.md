---
title: RunsClient
kind: class
source: https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient
descriptionZh: 通过 `Client.runs` 创建或查询运行、等待结果、取消运行，或订阅与重新加入运行的事件流。
status: translated
qualifiedName: @langchain/langgraph-sdk/RunsClient
version: 2.0.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/src/client.ts#L1344
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/LICENSE
---

# RunsClient

> `@langchain/langgraph-sdk`

通过 `Client.runs` 创建或查询运行、等待结果、取消运行，或订阅与重新加入运行的事件流。

## 签名 {#signature}

```javascript
class RunsClient
```

## 继承 {#extends}

- `BaseClient`

## 构造函数 {#constructors}

- [`constructor()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/constructor)

## 属性 {#properties}

- `apiUrl`
- `asyncCaller`
- `defaultHeaders`
- `onRequest`
- `timeoutMs`

## 方法 {#methods}

- [`cancel()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/cancel)
- [`create()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/create)
- [`createBatch()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/createBatch)
- [`delete()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/delete)
- [`fetch()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/fetch)
- [`get()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/get)
- [`join()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/join)
- [`joinStream()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/joinStream)
- [`list()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/list)
- [`prepareFetchOptions()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/prepareFetchOptions)
- [`stream()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/stream)
- [`streamWithRetry()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/streamWithRetry)
- [`wait()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient/wait)
