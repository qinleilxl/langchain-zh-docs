---
title: Client
kind: class
source: https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/Client
descriptionZh: 通过统一入口访问 LangGraph Agent Server 的助手、线程、运行、定时任务和键值存储。
status: translated
qualifiedName: @langchain/langgraph-sdk/Client
version: 2.0.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/src/client.ts#L2079
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/LICENSE
---

# Client

> `@langchain/langgraph-sdk`

LangGraph Agent Server 的 SDK 客户端。构造时接收可选的 `ClientConfig`，并将配置用于各个子客户端。泛型可分别指定线程状态、更新数据和自定义事件的类型。

## 签名 {#signature}

```javascript
class Client
```

## 构造函数 {#constructors}

- [`constructor()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/Client/constructor)

## 属性 {#properties}

- `assistants: AssistantsClient`：管理助手。
- `crons: CronsClient`：管理定时运行。
- [`runs: RunsClient<TStateType, TUpdateType, TCustomEventType>`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient)：管理运行。
- `store: StoreClient`：访问键值存储。
- [`threads: ThreadsClient<TStateType, TUpdateType>`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient)：管理线程。
