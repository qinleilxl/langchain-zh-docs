---
title: "类型安全"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/type-safety"
descriptionZh: "用智能体品牌类型推断状态、工具调用和子智能体的类型。"
status: "translated"
qualifiedName: "@langchain/vue/type-safety"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 类型安全

> `@langchain/vue`

`@langchain/vue` 支持**从智能体的品牌类型推断类型**。将 `typeof agent` 传入组合式函数，就能推断状态、工具调用以及 DeepAgents 的子智能体状态映射。未用智能体辅助函数构建的图，仍可直接使用普通的状态泛型。

## 从智能体的品牌类型推断 {#agent-brand-inference}

传入 `typeof agent`，即可推断状态、工具调用的联合类型，以及 DeepAgents 的子智能体状态映射：

```ts
import type { agent } from "./agent";
import { useStream } from "@langchain/vue";

const stream = useStream<typeof agent>({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});

// stream.values.value is inferred
// stream.toolCalls.value is a discriminated union of your tools
// stream.subagents.value carries per-subagent state types
```

`useStreamContext<typeof agent>()` 也有相同的推断效果；向配套的选择器组合式函数传入指定作用域的目标时，同样可以推断：

```ts
const messages = useMessages(stream); // BaseMessage[]
const tools = useToolCalls<typeof agent>(stream);
const state = useValues<typeof agent>(stream);
```

## 自定义状态类型 {#custom-state-types}

普通的状态结构可直接作为类型参数传入。第二和第三个泛型参数分别是 `InterruptType` 和 `ConfigurableType`：

```ts
import { useStream } from "@langchain/vue";
import type { BaseMessage } from "@langchain/core/messages";

interface MyState {
  messages: BaseMessage[];
  context?: string;
}

const stream = useStream<MyState, { question: string }>({
  assistantId: "my-graph",
  apiUrl: "http://localhost:2024",
});
```

## 通过 props 逐层传递流 {#prop-drilling-the-stream}

两种常见的 props 结构分别对应以下类型别名：

- **[`UseStreamReturn<T>`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn)** 是完整推断后的返回类型。如果子组件需要以明确类型访问状态或工具调用，可使用 `{ stream: UseStreamReturn<typeof agent> }` 形式的 props。[`UseStreamResult<T>`](https://reference.langchain.com/javascript/langchain-vue/UseStreamResult) 是同一类型的别名。
- **[`AnyStream`](https://reference.langchain.com/javascript/langchain-vue/AnyStream)** 是擦除具体类型的流句柄（`UseStreamReturn<any, any, any>`）。如果子组件只是将 `stream` 转交给选择器组合式函数，不关心底层状态结构，就用此类型。

```ts
import type { AnyStream, UseStreamReturn } from "@langchain/vue";
import type { agent } from "./agent";

function ChatPanel(props: { stream: UseStreamReturn<typeof agent> }) {
  // props.stream.values.value is typed here
}

function SubgraphCard(props: { stream: AnyStream; subgraph: SubgraphDiscoverySnapshot }) {
  // props.stream is only used to feed selector hooks — no generic required
}
```

## 辅助类型 {#type-helpers}

| 辅助类型 | 用途 |
| --- | --- |
| [`InferStateType<T>`](https://reference.langchain.com/javascript/langchain-vue/InferStateType) | 从已编译的图、智能体的品牌类型或智能体工具数组中提取状态结构。 |
| [`InferToolCalls<T>`](https://reference.langchain.com/javascript/langchain-vue/InferToolCalls) | 推导不同工具调用结构组成的可辨识联合类型。 |
| [`InferToolOutput<T>`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L196) | 推导单个工具的输出类型。固定版本从 `@langchain/langgraph-sdk` 导出此类型，`@langchain/vue` 不直接导出。 |
| [`InferSubagentStates<T>`](https://reference.langchain.com/javascript/langchain-vue/InferSubagentStates) | 从 DeepAgent 的品牌类型推导 `{ name: State, … }` 映射。 |
| [`WidenUpdateMessages<T>`](https://reference.langchain.com/javascript/langchain-vue/WidenUpdateMessages) | 扩宽 `messages` 的类型，使传输格式和 `BaseMessage` 实例都能通过 `submit()` 的类型检查。 |
| [`StreamSubmitOptions<State, Configurable>`](https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions) | `submit()` 接受的选项结构。 |
| `AgentServerAdapter` / `HttpAgentServerAdapter` | 自定义传输所用的接口及便捷类。参见[**传输方式**](https://reference.langchain.com/javascript/langchain-vue/transports)。 |
| `SelectorTarget` / `SubagentDiscoverySnapshot` / `SubgraphDiscoverySnapshot` | 用于渲染指定作用域视图的组件。参见[**选择器**](https://reference.langchain.com/javascript/langchain-vue/selectors)和[**子智能体**](https://reference.langchain.com/javascript/langchain-vue/subagents)。 |
| [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-vue/AssembledToolCall)、[`ToolCallStatus`](https://reference.langchain.com/javascript/langchain-vue/ToolCallStatus) | 用于渲染工具调用界面。 |
| [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/MessageMetadata)、`UseSubmissionQueueReturn`、`SubmissionQueueEntry` | 配套组合式函数的返回结构。参见[**选择器**](https://reference.langchain.com/javascript/langchain-vue/selectors)。 |

## API 参考 {#api-reference}

### 接口 {#interfaces}

- [`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn)：Vue 绑定中的 useStream 返回类型；响应式投影遵循 Vue 的引用约定。
- [`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions)
- [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-vue/AssembledToolCall)：供框架绑定使用的响应式工具调用句柄，组装器在收到事件时更新状态、错误与输出。
- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/MessageMetadata)：按消息 ID 记录的元数据，通过 useMessageMetadata(stream, messageId) 提供给应用。

### 类型别名 {#types}

- [`InferStateType`](https://reference.langchain.com/javascript/langchain-vue/InferStateType)：从智能体、图或直接提供的状态类型推断状态。按约定识别智能体和已编译图等不同输入。
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-vue/InferToolCalls)：按智能体品牌类型或 LangChain 工具数组推断 AssembledToolCall 的可辨识联合类型；无法推断时使用无具体类型的默认句柄。
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-vue/InferSubagentStates)：从 DeepAgent 推断由子智能体名称到状态类型的映射。其他输入则返回 DefaultSubagentStates。
- [`WidenUpdateMessages`](https://reference.langchain.com/javascript/langchain-vue/WidenUpdateMessages)：扩宽更新类型，使 messages 也接受 @langchain/core 的单个 BaseMessage 实例或实例数组。
- [`UseStreamResult`](https://reference.langchain.com/javascript/langchain-vue/UseStreamResult)：完整解析后的流句柄类型的便捷别名。
- [`AnyStream`](https://reference.langchain.com/javascript/langchain-vue/AnyStream)：擦除具体状态类型的流句柄，适用于只向选择器转交流而不直接读取 values 的辅助函数与包装组件，对应 React 的 AnyStream。
- [`ToolCallStatus`](https://reference.langchain.com/javascript/langchain-vue/ToolCallStatus)：单次工具调用的高层结果状态。
- [`ToolCallWithResult`](https://reference.langchain.com/javascript/langchain-vue/ToolCallWithResult)：将工具调用与其结果配对，便于在界面上同时呈现两者。
- [`ToolCallState`](https://reference.langchain.com/javascript/langchain-vue/ToolCallState)：工具调用的生命周期状态：pending 等待结果，completed 表示执行成功，error 表示执行失败（result.status === "error"）。
- [`DefaultToolCall`](https://reference.langchain.com/javascript/langchain-vue/DefaultToolCall)：没有具体工具定义时使用的默认工具调用类型。
- [`ToolCallsFromTools`](https://reference.langchain.com/javascript/langchain-vue/ToolCallsFromTools)：从一组工具推断工具调用的联合类型，支持用 @langchain/core/tools 的 tool() 创建的工具。
- [`MessageMetadataMap`](https://reference.langchain.com/javascript/langchain-vue/MessageMetadataMap)：MessageMetadataTracker.store 暴露的只读映射。
