---
title: "Tool calling"
titleZh: "工具调用"
descriptionZh: "用类型安全的界面卡片展示工具参数、执行结果和错误。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/tool-calling
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 工具调用

> 用内容丰富、类型安全的界面卡片展示智能体的工具调用

智能体可以调用外部工具，例如天气 API、计算器、网页搜索和数据库查询。工具以原始 JSON 返回结果。本模式演示如何为智能体的每次工具调用渲染结构化、类型安全的界面卡片，并处理加载和错误状态。

## 工具调用的工作原理 {#how-tool-calling-works}

当 LangGraph 智能体判断需要外部数据时，它会在 AI 消息中发出一个或多个**工具调用**。每次调用包括：

* **name**：调用的工具，例如 `"get_weather"` 或 `"calculator"`
* **args**：传给工具的结构化参数
* **id**：将调用与其结果关联起来的唯一标识符

智能体运行时执行工具，结果以 `ToolMessage` 的形式返回。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) Hook 将这些信息统一汇总到一个可直接渲染的 `toolCalls` 数组中。

## 设置 `useStream` {#setting-up-usestream}

第一步是将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接入智能体后端。这个 Hook 会返回响应式状态，包括随智能体输出实时更新的 `toolCalls` 数组。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
>
> const AGENT_URL = "http://localhost:2024";
>
> export function Chat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "tool_calling",
>   });
>
>   return (
>     <div>
>       {stream.messages.map((msg) => (
>         <Message key={msg.id} message={msg} toolCalls={stream.toolCalls} />
>       ))}
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
>
> const AGENT_URL = "http://localhost:2024";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: AGENT_URL,
>   assistantId: "tool_calling",
> });
> </script>
>
> <template>
>   <div>
>     <Message
>       v-for="msg in stream.messages.value"
>       :key="msg.id"
>       :message="msg"
>       :tool-calls="stream.toolCalls.value"
>     />
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>
>   const AGENT_URL = "http://localhost:2024";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "tool_calling",
>   });
> </script>
>
> <div>
>   {#each stream.messages as msg (msg.id)}
>     <Message message={msg} toolCalls={stream.toolCalls} />
>   {/each}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { injectStream } from "@langchain/angular";
>
> const AGENT_URL = "http://localhost:2024";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     @for (msg of stream.messages(); track msg.id) {
>       <app-message [message]="msg" [toolCalls]="stream.toolCalls()" />
>     }
>   `,
> })
> export class ChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "tool_calling",
>   });
> }
> ```

## AssembledToolCall 类型 {#the-assembledtoolcall-type}

`toolCalls` 数组中的每一项都是一个 `AssembledToolCall` 对象：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
interface AssembledToolCall<
  TName extends string = string,
  TInput = unknown,
  TOutput = unknown,
> {
  name: TName;
  callId: string;
  id: string;
  namespace: string[];
  input: TInput;
  args: TInput;
  output: TOutput | null;
  status: "running" | "finished" | "error";
  error: string | undefined;
}
```

| 属性 | 说明 |
| - | - |
| `name` | 工具名称，例如 `"get_weather"` |
| `callId` | 与 AI 消息的 `tool_calls` 条目匹配的唯一 ID |
| `id` | `callId` 的别名，与消息中的工具调用字段一致 |
| `namespace` | 发出工具调用的命名空间 |
| `input` | 智能体传给工具的结构化参数 |
| `args` | `input` 的别名，与消息中的工具调用字段一致 |
| `output` | 调用成功后的工具输出；调用进行中或出错后为 `null` |
| `status` | 生命周期状态：`"running"`、`"finished"` 或 `"error"` |
| `error` | 工具调用失败时的错误详情 |

## 按消息筛选工具调用 {#filtering-tool-calls-per-message}

一条 AI 消息可能触发多次工具调用，而对话中又可能有多条 AI 消息。要把工具卡片渲染在对应的消息下，请用消息的 `tool_calls` 数组匹配 `callId`：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function Message({
  message,
  toolCalls,
}: {
  message: AIMessage;
  toolCalls: AssembledToolCall[];
}) {
  const messageToolCalls = toolCalls.filter((tc) =>
    message.tool_calls?.find((t) => t.id === tc.callId)
  );

  return (
    <div>
      <p>{message.text}</p>
      {messageToolCalls.map((tc) => (
        <ToolCard key={tc.callId} toolCall={tc} />
      ))}
    </div>
  );
}
```

## 构建专用工具卡片 {#building-specialized-tool-cards}

为每个工具构建专用 UI 组件，而不是直接显示原始 JSON。根据 `name` 选择对应的卡片：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function ToolCard({ toolCall }: { toolCall: AssembledToolCall }) {
  if (toolCall.status === "running") {
    return <LoadingCard name={toolCall.name} />;
  }

  if (toolCall.status === "error") {
    return <ErrorCard name={toolCall.name} error={toolCall.error} />;
  }

  switch (toolCall.name) {
    case "get_weather":
      return <WeatherCard input={toolCall.input} output={toolCall.output} />;
    case "calculator":
      return (
        <CalculatorCard input={toolCall.input} output={toolCall.output} />
      );
    case "web_search":
      return <SearchCard input={toolCall.input} output={toolCall.output} />;
    default:
      return <GenericToolCard toolCall={toolCall} />;
  }
}
```

### 天气卡片示例 {#weather-card-example}

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function WeatherCard({
  input,
  output,
}: {
  input: { location: string };
  output: { temperature: number; condition: string };
}) {
  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-center gap-2">
        <CloudIcon />
        <h3 className="font-semibold">{input.location}</h3>
      </div>
      <div className="mt-2 text-3xl font-bold">{output.temperature}°F</div>
      <p className="text-muted-foreground">{output.condition}</p>
    </div>
  );
}
```

### 加载和错误状态 {#loading-and-error-states}

务必处理等待完成和出错的状态，给用户明确的反馈：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function LoadingCard({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border p-4 animate-pulse">
      <Spinner />
      <span>Running {name}...</span>
    </div>
  );
}

function ErrorCard({ name, error }: { name: string; error?: unknown }) {
  return (
    <div className="rounded-lg border border-red-300 bg-red-50 p-4">
      <h3 className="font-semibold text-red-700">Error in {name}</h3>
      <p className="text-sm text-red-600">
        {String(error ?? "Tool execution failed")}
      </p>
    </div>
  );
}
```

## 类型安全的工具参数 {#type-safe-tool-arguments}

如果工具定义了结构化模式，则可以用 `ToolCallFromTool` 工具类型为 `args` 提供完整的类型信息：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const getWeather = tool(async ({ location }) => { /* ... */ }, {
  name: "get_weather",
  description: "Get the current weather for a location",
  schema: z.object({
    location: z.string().describe("City name"),
  }),
});

type WeatherToolCall = ToolCallFromTool<typeof getWeather>;
// WeatherToolCall.input and WeatherToolCall.args are now { location: string }
```

> [!TIP]
>
> `ToolCallFromTool` 提供编译时类型安全检查。工具模式发生变更时，UI 组件会立即报告类型错误。

## 在流式文本中穿插渲染工具调用 {#rendering-tool-calls-inline-with-streaming-text}

工具调用往往和流式文本交错到达。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) Hook 让 `toolCalls` 与流保持同步，因此智能体一发出调用，工具尚未执行完毕，等待完成的卡片就会显示出来。

用户会看到：

1. 随流式输出逐步出现的 AI 文本
2. 发出工具调用时立即显示的加载卡片
3. 工具完成后，卡片更新并显示结果

> [!NOTE]
>
> 工具调用会就地更新。同一个 `callId` 会从 `"running"` 变为 `"finished"` 或 `"error"`，因此界面只需用新状态重新渲染同一个组件。

## 处理多个并发工具调用 {#handling-multiple-concurrent-tool-calls}

智能体可以并行调用多个工具，`toolCalls` 数组中可以同时存在多个 `status: "running"` 的条目。每项调用独立完成，因此界面应能显示部分调用已经完成的情况：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function ToolCallList({ toolCalls }: { toolCalls: AssembledToolCall[] }) {
  const pending = toolCalls.filter((tc) => tc.status === "running");
  const completed = toolCalls.filter((tc) => tc.status === "finished");

  return (
    <div className="space-y-2">
      {completed.map((tc) => (
        <ToolCard key={tc.callId} toolCall={tc} />
      ))}
      {pending.map((tc) => (
        <LoadingCard key={tc.callId} name={tc.name} />
      ))}
    </div>
  );
}
```

## 最佳实践 {#best-practices}

构建工具调用界面时，请遵循这些建议：

* **务必处理三种状态**：`running`、`finished` 和 `error`。用户不应看到空白卡片。
* **安全地验证结果**：工具输出类型为 `unknown`，应为各卡片先缩窄类型。
* **提供通用回退方式**：并非每种工具都需要定制卡片。遇到未知工具名时，可以渲染可折叠的 JSON 视图。
* **在加载时显示工具名称和参数**：即使结果尚未返回，用户也想知道智能体在做什么。
* **保持卡片紧凑**：工具卡片穿插在聊天消息中，避免使用过大的组件占据聊天区域。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/tool-calling.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
