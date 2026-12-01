---
title: stream
kind: method
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent/stream
descriptionZh: "运行智能体，并实时返回可异步迭代的状态更新。"
status: translated
qualifiedName: "langchain/browser/ReactAgent/stream"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L1289
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

运行智能体，并实时返回可异步迭代的状态更新。

## 签名 {#signature}

```typescript
async stream<
  TStreamMode extends StreamMode | StreamMode[] | undefined,
  TSubgraphs extends boolean,
  TEncoding extends "text/event-stream" | undefined,
>(
  state: InvokeStateParameter<Types>,
  config?: StreamConfiguration<
    InferContextInput<
      Types["Context"] extends AnyAnnotationRoot | InteropZodObject
        ? Types["Context"]
        : AnyAnnotationRoot
    > &
      InferMiddlewareContextInputs<Types["Middleware"]>,
    TStreamMode,
    TSubgraphs,
    TEncoding
  >
): Promise<
  IterableReadableStream<
    StreamOutputMap<
      TStreamMode,
      TSubgraphs,
      MergedAgentState<Types>,
      MergedAgentState<Types>,
      string,
      unknown,
      unknown,
      TEncoding
    >
  >
>;
```

工作流程与 [`invoke()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/invoke) 相同，但可在节点完成时读取中间结果，用于展示进度、观察状态或响应变化。需要逐 token 等更细粒度的事件时，请参见 [`streamEvents()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/streamEvents)。

## 参数 {#parameters}

### `state` {#state}

必填。传入带有 `messages` 数组的初始状态，也可以一并传入中间件定义的状态字段。需要更灵活的流程控制时，可传入 LangGraph 的 `Command`。

### `config` {#config}

可选。可配置本次调用的运行参数：

- `context`：本次调用的上下文。
- `configurable`：LangGraph 运行选项，例如 `thread_id` 或 `run_id`。
- `store`：智能体可访问的存储，参见[记忆存储](https://docs.langchain.com/oss/javascript/langgraph/memory#memory-storage)。
- `signal`：可选的 `AbortSignal`，用于取消运行。
- `recursionLimit`：限制图可执行的步数。
- `streamMode`：选择流式输出模式，参见[受支持的模式](https://docs.langchain.com/oss/javascript/langgraph/streaming#supported-stream-modes)。

## 返回值 {#returns}

返回解析为 `IterableReadableStream` 的 Promise。各个节点完成后会按流模式发出更新，输出形状随配置而变化。

## 示例 {#examples}

以下为上游示例，保留原样。该片段中的旧字段 `llm` 在本版本应改为 `model`；通常通过 [`createAgent()`](https://reference.langchain.com/javascript/langchain/browser/createAgent) 创建智能体。

```typescript
const agent = new ReactAgent({
  llm: myModel,
  tools: [calculator, webSearch]
});

const stream = await agent.stream({
  messages: [{ role: "human", content: "What's 2+2 and the weather in NYC?" }]
});

for await (const chunk of stream) {
  console.log(chunk); // State update from each node
}
```

