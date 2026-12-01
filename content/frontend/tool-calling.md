---
title: "Tool calling"
titleZh: "工具调用"
source: https://docs.langchain.com/oss/python/langchain/frontend/tool-calling
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找其他页面。

# 工具调用

> 通过类型安全的界面卡片展示智能体的工具调用

智能体可以调用天气 API、计算器、网页搜索、数据库查询等外部工具，结果以原始 JSON 返回。本页介绍如何为智能体的每次工具调用渲染结构清晰、类型安全的卡片，并处理加载状态和错误。

## 工具调用原理 {#how-tool-calling-works}

LangGraph 智能体判断需要外部数据时，会在 AI 消息中发出一个或多个**工具调用**。每个调用都包含：

* **name**：要调用的工具，例如 `"get_weather"` 或 `"calculator"`
* **args**：传给工具的结构化参数
* **id**：将调用与结果关联起来的唯一标识符

智能体运行时执行工具，结果以 `ToolMessage` 返回。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 将这些信息汇总到一个 `toolCalls` 数组中，供界面直接渲染。

## 设置 `useStream` {#setting-up-usestream}

先将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接入智能体后端。这个钩子返回响应式状态，其中包含 `toolCalls` 数组，会随智能体的流式输出实时更新。

> [!NOTE]
>
> 示例使用 `useStream<typeof myAgent>` 获得类型安全的流式状态。有关类型推断，请参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

const AGENT_URL = "http://localhost:2024";

export function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "tool_calling",
  });

  return (
    <div>
      {stream.messages.map((msg) => (
        <Message key={msg.id} message={msg} toolCalls={stream.toolCalls} />
      ))}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "tool_calling",
});
</script>

<template>
  <div>
    <Message
      v-for="msg in stream.messages.value"
      :key="msg.id"
      :message="msg"
      :tool-calls="stream.toolCalls.value"
    />
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "tool_calling",
  });
</script>

<div>
  {#each stream.messages as msg (msg.id)}
    <Message message={msg} toolCalls={stream.toolCalls} />
  {/each}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-chat",
  template: `
    @for (msg of stream.messages(); track msg.id) {
      <app-message [message]="msg" [toolCalls]="stream.toolCalls()" />
    }
  `,
})
export class ChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "tool_calling",
  });
}
```

## `AssembledToolCall` 类型 {#the-assembledtoolcall-type}

`toolCalls` 数组中的每个条目都是一个 `AssembledToolCall` 对象：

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
| `callId` | 唯一 ID，对应 AI 消息中的 `tool_calls` 条目 |
| `id` | `callId` 的别名，与消息中的工具调用一致 |
| `namespace` | 发出工具调用的命名空间 |
| `input` | 智能体传给工具的结构化参数 |
| `args` | `input` 的别名，与消息中的工具调用一致 |
| `output` | 成功调用后的工具输出；运行中或出错后为 `null` |
| `status` | 生命周期状态：`"running"`、`"finished"` 或 `"error"` |
| `error` | 调用失败时的错误详情 |

## 按消息筛选工具调用 {#filtering-tool-calls-per-message}

一条 AI 消息可能触发多个工具调用，而一次对话也可能包含多条 AI 消息。要在每条消息下显示对应的卡片，将 `callId` 与该消息 `tool_calls` 数组中的调用匹配即可：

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

与其直接显示原始 JSON，不如为每个工具构建专用界面组件。根据 `name` 选择所需的卡片：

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

始终处理等待和错误状态，让用户清楚当前发生了什么：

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

如果工具定义使用结构化架构，可以用 `ToolCallFromTool` 实用类型为 `args` 提供完整的类型信息：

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
> `ToolCallFromTool` 提供编译时类型检查。如果工具的架构发生变化，界面组件中不匹配的类型会立刻报错。

## 在流式文本中内联渲染工具调用 {#rendering-tool-calls-inline-with-streaming-text}

工具调用通常与流式文本交错到达。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 会让 `toolCalls` 与流同步，因此智能体一发出调用，卡片就会进入等待状态，无需等工具运行完成才显示。

因此，用户会依次看到：

1. 陆续显示的 AI 文本。
2. 工具调用发出时立刻出现的加载卡片。
3. 工具运行结束后，卡片更新并显示结果。

> [!NOTE]
>
> 工具调用会就地更新。同一个 `callId` 会从 `"running"` 变为 `"finished"` 或 `"error"`，因此界面会用新状态重新渲染同一个组件。

## 处理多个并发工具调用 {#handling-multiple-concurrent-tool-calls}

智能体可以并行调用多个工具。`toolCalls` 数组可能同时有多个 `status: "running"` 的条目。每个调用都会独立完成，因此界面应能在部分调用已完成时正常显示：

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

构建工具调用界面时，可以参考以下做法：

* **处理全部三种状态。** 覆盖 `running`、`finished` 和 `error`，不要让用户看到空白卡片。
* **安全验证结果。** 工具输出的类型是 `unknown`，先针对具体卡片缩小并验证类型，再使用输出。
* **提供通用备用视图。** 并非每个工具都需要定制卡片。工具名称未知时，可以显示可折叠的 JSON 视图。
* **加载时显示工具名称和参数。** 即使结果还没返回，用户也能知道智能体正在做什么。
* **保持卡片紧凑。** 工具卡片和聊天消息内联显示，过大的卡片会挤占对话空间。

***

可通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs.md)接入你使用的智能体，获取实时回答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/tool-calling.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
