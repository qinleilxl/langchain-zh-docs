---
title: ReactAgent
kind: class
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent
descriptionZh: "封装将语言模型、工具和中间件组合起来的 ReAct 智能体。"
status: translated
qualifiedName: "langchain/browser/ReactAgent"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L164
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

封装将语言模型、工具和中间件组合起来的 ReAct 智能体。

## 签名 {#signature}

```typescript
export class ReactAgent<
  Types extends AgentTypeConfig = AgentTypeConfig<
    Record<string, any>,
    undefined,
    AnyAnnotationRoot,
    readonly AnyAgentMiddleware[],
    readonly (ClientTool | ServerTool)[],
    ReadonlyArray<() => StreamTransformer<any>>
  >,
>
```

此类由 [`createAgent`](https://reference.langchain.com/javascript/langchain/browser/createAgent) 创建。泛型 `Types` 由 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig) 汇总；它为输出、状态、上下文、中间件、工具及流转换器提供统一的类型配置。

## 属性 {#properties}

### `options` {#member-options-0}

类型：`CreateAgentParams<Types["Response"], Types["State"], Types["Context"]>`。创建智能体时传入的配置。

### `checkpointer` {#member-checkpointer-1}

类型：`boolean | BaseCheckpointSaver<number> | undefined`。当前的检查点保存配置，可以是保存器对象、布尔值或 `undefined`。

### `graph` {#member-graph-2}

类型：`AgentGraph<Types>`。表示已编译工作流程的 LangGraph 图。

### `store` {#member-store-3}

类型：`BaseStore | undefined`。智能体配置的存储对象，未配置时为 `undefined`。

## 方法 {#methods}

### [`drawMermaid()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/drawMermaid) {#member-drawMermaid-0}

类型：`Promise<string>`。以 Mermaid 语法字符串表示工作流程图。

### [`drawMermaidPng()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/drawMermaidPng) {#member-drawMermaidPng-1}

类型：`Promise<Uint8Array<ArrayBuffer>>`。返回工作流程图的 PNG 图像。

### [`invoke()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/invoke) {#member-invoke-2}

类型：`Promise<MergedAgentState<Types>>`。处理输入状态并异步返回最终状态。一次调用可处理输入消息、调用模型、执行其请求的工具，并运行 `beforeModel`、`afterModel` 等适用中间件钩子。

### [`stream()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/stream) {#member-stream-3}

类型：`Promise<IterableReadableStream<StreamOutputMap<TStreamMode, TSubgraphs, MergedAgentState<Types>, MergedAgentState<Types>, string, unknown, unknown, TEncoding>>>`。以异步可迭代对象实时提供高层状态更新，无需等到运行结束。可用于展示中间结果、跟踪进度，或在节点完成时响应状态变化。需要模型 token 等更细粒度事件时，使用 `streamEvents()`。

### [`streamEvents()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/streamEvents) {#member-streamEvents-4}

类型：`Promise<AgentRunStream<MergedAgentState<Types>, Types["Tools"], InferStreamExtensions<Types["StreamTransformers"]>>>`。设置 `version: "v3"` 后返回 `AgentRunStream`，便于按类型读取消息、工具调用和中间件事件，无需自行处理 Pregel 通道、流模式或命名空间。未显式选择版本时保留旧版 LangGraph 事件流，以兼容 LangGraph Platform 集成。v3 仍是实验性 API，未来主要版本可能将其设为默认。

### [`withConfig()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/withConfig) {#member-withConfig-5}

类型：`ReactAgent<Types>`。把新配置与当前默认配置合并，并返回新的 `ReactAgent`。其合并方式与 LangGraph 的 `Pregel.withConfig()` 一致；之后在 `invoke()` 或 `stream()` 时显式提供的配置优先。

## 示例 {#examples}

```typescript
// Using the type bag pattern
type MyTypes = AgentTypeConfig<
  { name: string },  // Response
  typeof myState,    // State
  typeof myContext,  // Context
  typeof middleware, // Middleware
  typeof tools       // Tools
>;

const agent: ReactAgent<MyTypes> = createAgent({ ... });
```

