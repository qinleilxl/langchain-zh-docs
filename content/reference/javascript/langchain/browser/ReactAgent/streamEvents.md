---
title: streamEvents
kind: method
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent/streamEvents
descriptionZh: "以流式方式读取智能体事件；v3 为消息、工具和中间件事件提供类型化接口。"
status: translated
qualifiedName: "langchain/browser/ReactAgent/streamEvents"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L1393
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

以流式方式读取智能体事件；v3 为消息、工具和中间件事件提供类型化接口。

## 签名 {#signature}

```typescript
streamEvents(
  state: InvokeStateParameter<Types>,
  config: InvokeConfiguration<
    InferContextInput<
      Types["Context"] extends AnyAnnotationRoot | InteropZodObject
        ? Types["Context"]
        : AnyAnnotationRoot
    > &
      InferMiddlewareContextInputs<Types["Middleware"]>
  > & {
    version: "v3";
    transformers?: ReadonlyArray<() => StreamTransformer<any>>;
  }
): Promise<
  AgentRunStream<
    MergedAgentState<Types>,
    Types["Tools"],
    InferStreamExtensions<Types["StreamTransformers"]>
  >
>;

streamEvents(
  state: InvokeStateParameter<Types>,
  config?: StreamConfiguration<
    InferContextInput<
      Types["Context"] extends AnyAnnotationRoot | InteropZodObject
        ? Types["Context"]
        : AnyAnnotationRoot
    > &
      InferMiddlewareContextInputs<Types["Middleware"]>,
    StreamMode | StreamMode[] | undefined,
    boolean,
    "text/event-stream" | undefined
  > & { version?: "v1" | "v2" },
  streamOptions?: Parameters<Runnable["streamEvents"]>[2]
): IterableReadableStream<StreamEvent>;

streamEvents(
  state: InvokeStateParameter<Types>,
  config:
    | (StreamConfiguration<
        InferContextInput<
          Types["Context"] extends AnyAnnotationRoot | InteropZodObject
            ? Types["Context"]
            : AnyAnnotationRoot
        > &
          InferMiddlewareContextInputs<Types["Middleware"]>,
        StreamMode | StreamMode[] | undefined,
        boolean,
        "text/event-stream" | undefined
      > & { version?: "v1" | "v2" })
    | undefined,
  streamOptions: Parameters<Runnable["streamEvents"]>[2]
): IterableReadableStream<StreamEvent>;
```

新建面向用户的流式功能时，请指定 `version: "v3"`。无需自行处理 Pregel 通道、流模式和命名空间路由。未指定版本时沿用旧版 LangGraph 事件流，以保持 LangGraph Platform 集成兼容。v3 仍是实验性接口，后续主要版本会将其设为默认。

## 参数 {#parameters}

### `state` {#state}

必填。传入带有 `messages` 数组的初始状态，也可以一并传入中间件定义的状态字段。需要更灵活的流程控制时，可传入 LangGraph 的 `Command`。

### `config` {#config}

使用 v3 时必填，并将 `version` 设为 `"v3"`。还可提供下列运行配置：

- `context`：本次调用的上下文。
- `configurable`：LangGraph 运行选项，例如 `thread_id` 或 `run_id`。
- `store`：智能体可访问的存储，参见[记忆存储](https://docs.langchain.com/oss/javascript/langgraph/memory#memory-storage)。
- `signal`：可选的 `AbortSignal`，用于取消运行。
- `recursionLimit`：限制图可执行的步数。
- `transformers`：本次调用专用的流转换器，在内置转换器和 `createAgent({ streamTransformers })` 注册的转换器之后运行。

## 返回值 {#returns}

选择 `version: "v3"` 时，返回解析为 `AgentRunStream` 的 Promise，可从中读取：

- `run.messages`：AI 消息的完整生命周期，可流式读取 `.text` 和 `.reasoning`。
- `run.toolCalls`：各次工具调用的流，包含 `.input`、`.output` 和 `.status`。
- `run.middleware`：智能体或模型调用前后的中间件事件。
- `run.values`：状态快照，既可异步迭代，也能像 Promise 一样等待。
- `run.output`：运行完成时的最终状态。
- `run.subgraphs`：子图各自的运行流。
- `run.extensions`：自定义流转换器产生的合并投影。

未指定版本时默认返回旧版 `"v2"` 事件流；显式使用 `"v1"` 或 `"v2"` 也会返回 `IterableReadableStream<StreamEvent>`。

## 示例 {#examples}

以下上游示例逐段输出消息文本，查看工具输入与结果，并在结束时获取最终状态。

```typescript
const run = await agent.streamEvents(
  {
    messages: [{ role: "user", content: "What's the weather in Paris?" }],
  },
  { version: "v3" }
);

// Stream all messages
for await (const msg of run.messages) {
  for await (const token of msg.text) {
    process.stdout.write(token);
  }
}

// Observe tool calls
for await (const call of run.toolCalls) {
  console.log(`Tool: ${call.name}`, call.input);
  console.log(`Result:`, await call.output);
}

// Get final state
const state = await run.output;
```

