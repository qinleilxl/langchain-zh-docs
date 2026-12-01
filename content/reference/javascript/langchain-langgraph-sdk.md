---
title: "@langchain/langgraph-sdk"
kind: "package"
source: "https://reference.langchain.com/javascript/langchain-langgraph-sdk"
descriptionZh: "调用 LangGraph REST API 的 JavaScript 和 TypeScript SDK。"
status: "translated"
qualifiedName: "@langchain/langgraph-sdk"
version: "2.0.0"
sourceDate: "2026-11-15"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/README.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/LICENSE"
---

## 概览 {#section-description}

<span id="langgraph-jsts-sdk"></span>

LangGraph JavaScript/TypeScript SDK 用于调用 LangGraph REST API。

## 快速入门 {#quick-start}

首先[安装 SDK](https://www.npmjs.com/package/@langchain/langgraph-sdk)：

```bash
pnpm add @langchain/langgraph-sdk
```

你需要一个正在运行的 LangGraph API 服务器。如果通过 `langgraph-cli` 在本地运行服务器，SDK 默认连接 `http://localhost:8123`。否则，请在创建客户端时指定服务器 URL。

```js
import { Client } from "@langchain/langgraph-sdk";

const client = new Client();

// List all assistants
const assistants = await client.assistants.search({
  metadata: null,
  offset: 0,
  limit: 10,
});

// We auto-create an assistant for each graph you register in config.
const agent = assistants[0];

// Start a new thread
const thread = await client.threads.create();

// Start a streaming run
const messages = [{ role: "human", content: "what's the weather in la" }];

const streamResponse = client.runs.stream(
  thread["thread_id"],
  agent["assistant_id"],
  {
    input: { messages },
  }
);

for await (const chunk of streamResponse) {
  console.log(chunk);
}
```

## 生成文档 {#documentation}

1. 生成文档。

   ```bash
   pnpm typedoc
   ```

2. 将生成的文件合并为一个 Markdown 文件。

   ```bash
   npx concat-md --decrease-title-levels --ignore=js_ts_sdk_ref.md --start-title-level-at 2 docs > docs/js_ts_sdk_ref.md
   ```

3. 将 `js_ts_sdk_ref.md` 复制到 MkDocs 目录。

   ```bash
   cp docs/js_ts_sdk_ref.md ../../docs/docs/cloud/reference/sdk/js_ts_sdk_ref.md
   ```

## 参考文档 {#reference-documentation}

可查阅 [SDK API 参考](https://reference.langchain.com/javascript/langchain-langgraph-sdk)以及[更多 JavaScript 使用示例](https://docs.langchain.com/langsmith/sdk#js)。

## 变更日志 {#change-log}

各版本的更新内容见[变更日志](https://github.com/langchain-ai/langgraphjs/blob/f38b91c6ede1ca8416034825f3d80f3f9a4700ff/libs/sdk/CHANGELOG.md)。

> 以下目录保留官方 API 名称。已收录的中文条目会打开站内页面，其余条目会打开官方英文参考。

## 类 {#section-classes}

- [`Auth`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/auth/Auth)
- [`HTTPException`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/auth/HTTPException)
- [`AssistantsClient`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/AssistantsClient)
- [`Client`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/Client)
- [`CronsClient`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/CronsClient)
- [`RunsClient`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RunsClient)
- [`StoreClient`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/StoreClient)
- [`ThreadsClient`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ThreadsClient)
- [`Client`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Client)
- [`FetchStreamTransport`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/FetchStreamTransport)
- [`SubagentManager`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubagentManager)

## 函数 {#section-functions}

- [`isStudioUser()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/auth/isStudioUser)
- [`getApiKey()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/getApiKey)
- [`overrideFetchImplementation()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/overrideFetchImplementation)
- [`getApiKey()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/getApiKey)
- [`getLogger()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/logging/getLogger)
- [`calculateDepthFromNamespace()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/calculateDepthFromNamespace)
- [`extractParentIdFromNamespace()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/extractParentIdFromNamespace)
- [`extractToolCallIdFromNamespace()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/extractToolCallIdFromNamespace)
- [`isSubagentNamespace()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/isSubagentNamespace)
- [`useStream()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/useStream)
- [`experimental_loadShare()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/experimental_loadShare)
- [`isRemoveUIMessage()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/isRemoveUIMessage)
- [`isUIMessage()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/isUIMessage)
- [`LoadExternalComponent()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/LoadExternalComponent)
- [`uiMessageReducer()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/uiMessageReducer)
- [`useStreamContext()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/useStreamContext)
- [`typedUi()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/server/typedUi)
- [`uiMessageReducer()`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/server/uiMessageReducer)

## 导出模块 {#section-modules}

- [`auth`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/auth)
- [`client`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client)
- [`index`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index)
- [`logging`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/logging)
- [`react`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react)
- [`react-ui`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui)
- [`react-ui/server`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/server)

## 接口 {#section-interfaces}

- [`AuthEventValueMap`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/auth/AuthEventValueMap)
- [`ClientConfig`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/ClientConfig)
- [`Assistant`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Assistant)
- [`AssistantBase`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/AssistantBase)
- [`AssistantGraph`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/AssistantGraph)
- [`AssistantsSearchResponse`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/AssistantsSearchResponse)
- [`AssistantVersion`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/AssistantVersion)
- [`BaseStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/BaseStream)
- [`Command`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Command)
- [`Cron`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Cron)
- [`CronCreateForThreadResponse`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/CronCreateForThreadResponse)
- [`CronCreateResponse`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/CronCreateResponse)
- [`GraphSchema`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/GraphSchema)
- [`Interrupt`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Interrupt)
- [`Item`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Item)
- [`ListNamespaceResponse`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ListNamespaceResponse)
- [`Run`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Run)
- [`RunsInvokePayload`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/RunsInvokePayload)
- [`SearchItem`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/SearchItem)
- [`SearchItemsResponse`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/SearchItemsResponse)
- [`Thread`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Thread)
- [`ThreadState`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ThreadState)
- [`ThreadTask`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ThreadTask)
- [`UseAgentStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/UseAgentStream)
- [`UseAgentStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/UseAgentStreamOptions)
- [`UseDeepAgentStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/UseDeepAgentStream)
- [`UseDeepAgentStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/UseDeepAgentStreamOptions)
- [`ClientConfig`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ClientConfig)
- [`AgentTypeConfigLike`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/AgentTypeConfigLike)
- [`CompiledSubAgentLike`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/CompiledSubAgentLike)
- [`DeepAgentTypeConfigLike`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/DeepAgentTypeConfigLike)
- [`SubAgentLike`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubAgentLike)
- [`SubagentStreamInterface`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubagentStreamInterface)
- [`SubagentToolCall`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubagentToolCall)
- [`UseStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseStream)
- [`UseStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseStreamOptions)
- [`UseStreamThread`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseStreamThread)
- [`UseStreamTransport`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseStreamTransport)
- [`BaseStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/BaseStream)
- [`UseAgentStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseAgentStream)
- [`UseAgentStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseAgentStreamOptions)
- [`UseDeepAgentStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseDeepAgentStream)
- [`UseDeepAgentStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseDeepAgentStreamOptions)
- [`RemoveUIMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/RemoveUIMessage)
- [`UIMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/UIMessage)
- [`RemoveUIMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/server/RemoveUIMessage)
- [`UIMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react-ui/server/UIMessage)

## 类型别名 {#section-types}

- [`AuthFilters`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/auth/AuthFilters)
- [`RequestHook`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/client/RequestHook)
- [`AIMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/AIMessage)
- [`BagTemplate`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/BagTemplate)
- [`Checkpoint`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Checkpoint)
- [`Config`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Config)
- [`CustomStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/CustomStreamEvent)
- [`DebugStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/DebugStreamEvent)
- [`DefaultValues`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/DefaultValues)
- [`ErrorStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ErrorStreamEvent)
- [`EventsStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/EventsStreamEvent)
- [`FeedbackStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/FeedbackStreamEvent)
- [`FunctionMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/FunctionMessage)
- [`HumanMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/HumanMessage)
- [`InferBag`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/InferBag)
- [`InferNodeNames`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/InferNodeNames)
- [`InferNodeReturnTypes`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/InferNodeReturnTypes)
- [`InferStateType`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/InferStateType)
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/InferSubagentStates)
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/InferToolCalls)
- [`Message`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Message)
- [`MessagesStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/MessagesStreamEvent)
- [`MessagesTupleStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/MessagesTupleStreamEvent)
- [`Metadata`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Metadata)
- [`MetadataStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/MetadataStreamEvent)
- [`OnConflictBehavior`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/OnConflictBehavior)
- [`RemoveMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/RemoveMessage)
- [`ResolveStreamInterface`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ResolveStreamInterface)
- [`ResolveStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ResolveStreamOptions)
- [`StreamMode`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/StreamMode)
- [`SystemMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/SystemMessage)
- [`ThreadStatus`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ThreadStatus)
- [`ToolMessage`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ToolMessage)
- [`UpdatesStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/UpdatesStreamEvent)
- [`ValuesStreamEvent`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/ValuesStreamEvent)
- [`RequestHook`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/RequestHook)
- [`BaseSubagentState`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/BaseSubagentState)
- [`DefaultSubagentStates`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/DefaultSubagentStates)
- [`DefaultToolCall`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/DefaultToolCall)
- [`ExtractAgentConfig`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ExtractAgentConfig)
- [`ExtractDeepAgentConfig`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ExtractDeepAgentConfig)
- [`ExtractSubAgentMiddleware`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ExtractSubAgentMiddleware)
- [`GetToolCallsType`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/GetToolCallsType)
- [`InferAgentToolCalls`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferAgentToolCalls)
- [`InferDeepAgentSubagents`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferDeepAgentSubagents)
- [`InferSubagentByName`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferSubagentByName)
- [`InferSubagentNames`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferSubagentNames)
- [`InferSubagentState`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferSubagentState)
- [`IsAgentLike`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/IsAgentLike)
- [`IsDeepAgentLike`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/IsDeepAgentLike)
- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/MessageMetadata)
- [`SubagentStateMap`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubagentStateMap)
- [`SubagentStatus`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubagentStatus)
- [`SubagentStream`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/SubagentStream)
- [`ToolCallFromTool`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ToolCallFromTool)
- [`ToolCallsFromTools`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ToolCallsFromTools)
- [`ToolCallState`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ToolCallState)
- [`ToolCallWithResult`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ToolCallWithResult)
- [`UseStreamCustom`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseStreamCustom)
- [`UseStreamCustomOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/UseStreamCustomOptions)
- [`InferBag`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferBag)
- [`InferNodeNames`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferNodeNames)
- [`InferStateType`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferStateType)
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferSubagentStates)
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/InferToolCalls)
- [`ResolveStreamInterface`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ResolveStreamInterface)
- [`ResolveStreamOptions`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/react/ResolveStreamOptions)
