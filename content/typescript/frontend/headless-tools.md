---
title: "Headless tools"
titleZh: "无头工具"
descriptionZh: "将工具模式保留在智能体端，在客户端执行需要浏览器或设备 API 的工具。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/headless-tools
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 无头工具

> 用无头工具实现在客户端运行浏览器与设备 API

无头工具让智能体可以调用必须在用户应用中执行的工具。智能体仍然只看到普通的工具模式，但实现位于前端，可以访问 IndexedDB、地理定位、剪贴板、画布、文件选择器等浏览器 API。

当数据不应离开设备时，此模式特别适用。本页演示使用了一组基于 IndexedDB 的浏览器记忆工具，以及一个完全在客户端运行的地理定位工具。

## 无头工具的工作原理 {#how-headless-tools-work}

简单来说，无头工具把工具模式与仅在浏览器运行的实现分开：

1. 在智能体上注册仅含模式的工具定义。
2. 在前端用 `.implement(...)` 实现对应的工具。
3. 将这些实现传给 `useStream({ tools: [...] })`。
4. 当智能体发出匹配的工具调用时，客户端执行该工具，并携带工具结果恢复被中断的运行。

> [!TIP]
>
> 把工具定义和实现放在不同的模块中。智能体和前端应共享定义，让工具名称与模式保持一致；仅在浏览器运行的代码放在客户端专用的 `impl` 模块中。

## 在智能体上注册工具 {#register-the-tool-on-the-agent}

演示定义了一组遵循相同模式的客户端工具：智能体公开工具模式，实际执行由前端负责。

在共享的 `tools.ts` 文件中一次性定义工具，供智能体和前端共同使用。

> [tab] tools.ts
>
> ```ts tools.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool } from "langchain";
>
> export const memoryPut = tool({
>   name: "memory_put",
>   description: "Store a memory in the user's browser.",
>   schema: z.object({
>     key: z.string(),
>     value: z.unknown(),
>   }),
> });
>
> export const memoryGet = tool({
>   name: "memory_get",
>   description: "Look up a memory stored in the user's browser.",
>   schema: z.object({
>     key: z.string(),
>   }),
> });
>
> export const geolocationGet = tool({
>   name: "geolocation_get",
>   description: "Get the user's current location from the browser.",
>   schema: z.object({
>     save: z.boolean().optional(),
>   }),
> });
> ```

> [tab] agent.ts
>
> ```ts agent.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { MemorySaver } from "@langchain/langgraph";
>
> import { geolocationGet, memoryGet, memoryPut } from "./tools";
>
> export const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [memoryPut, memoryGet, geolocationGet],
>   checkpointer: new MemorySaver(),
> });
> ```

## 实现浏览器端行为 {#implement-the-browser-behavior}

把客户端专用的逻辑放入独立模块，并用 `.implement(...)` 将它绑定到工具。实际演示包含更完整的 IndexedDB 存储，支持搜索、列出条目、过期和删除。下面的示例展示了相同的整体结构：

```ts impl.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import {
  geolocationGet as geolocationGetDefinition,
  memoryGet as memoryGetDefinition,
  memoryPut as memoryPutDefinition,
} from "./tools";

async function saveMemory(key: string, value: unknown) {
  localStorage.setItem(`agent-memory:${key}`, JSON.stringify(value));
}

async function getMemory(key: string) {
  const value = localStorage.getItem(`agent-memory:${key}`);
  return value ? JSON.parse(value) : null;
}

export const memoryPut = memoryPutDefinition.implement(async ({ key, value }) => {
  await saveMemory(key, value);
  return { success: true, key };
});

export const memoryGet = memoryGetDefinition.implement(async ({ key }) => {
  const value = await getMemory(key);
  return value === null ? { found: false, key } : { found: true, key, value };
});

export const geolocationGet = geolocationGetDefinition.implement(
  async ({ save = true }) => {
    const position = await new Promise<GeolocationPosition>((resolve, reject) =>
      navigator.geolocation.getCurrentPosition(resolve, reject),
    );

    const location = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
    };

    if (save) {
      await saveMemory("user_location", location);
    }

    return location;
  },
);
```

## 将工具实现接入 `useStream` {#wire-the-implementations-into-usestream}

把实现好的工具传给 `useStream`。智能体发出匹配的工具调用时，Hook 会执行客户端实现，然后恢复运行。

智能体状态可由智能体定义推断得出：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { myAgent } from "./agent";

export type AgentState = typeof myAgent;
```

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
>
> import { geolocationGet, memoryGet, memoryPut } from "./impl";
> import type { AgentState } from "./types";
>
> const AGENT_URL = "http://localhost:2024";
>
> export function Chat() {
>   const stream = useStream<AgentState>({
>     apiUrl: AGENT_URL,
>     assistantId: "headless_tools",
>     tools: [memoryPut, memoryGet, geolocationGet],
>   });
>
>   return <ChatView messages={stream.messages} toolCalls={stream.toolCalls} />;
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
>
> import { geolocationGet, memoryGet, memoryPut } from "./impl";
> import type { AgentState } from "./types";
>
> const AGENT_URL = "http://localhost:2024";
>
> const stream = useStream<AgentState>({
>   apiUrl: AGENT_URL,
>   assistantId: "headless_tools",
>   tools: [memoryPut, memoryGet, geolocationGet],
> });
> </script>
>
> <template>
>   <ChatView
>     :messages="stream.messages.value"
>     :tool-calls="stream.toolCalls.value"
>   />
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>
>   import { geolocationGet, memoryGet, memoryPut } from "./impl";
>   import type { AgentState } from "./types";
>
>   const AGENT_URL = "http://localhost:2024";
>
>   const { messages, toolCalls } = useStream<AgentState>({
>     apiUrl: AGENT_URL,
>     assistantId: "headless_tools",
>     tools: [memoryPut, memoryGet, geolocationGet],
>   });
> </script>
>
> <ChatView messages={$messages} toolCalls={$toolCalls} />
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { useStream } from "@langchain/angular";
>
> import { geolocationGet, memoryGet, memoryPut } from "./impl";
> import type { AgentState } from "./types";
>
> const AGENT_URL = "http://localhost:2024";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     <app-chat-view
>       [messages]="stream.messages()"
>       [toolCalls]="stream.toolCalls()"
>     />
>   `,
> })
> export class ChatComponent {
>   stream = useStream<AgentState>({
>     apiUrl: AGENT_URL,
>     assistantId: "headless_tools",
>     tools: [memoryPut, memoryGet, geolocationGet],
>   });
> }
> ```

## 在消息中展示工具活动 {#render-tool-activity-inline}

演示把每次记忆或地理定位操作显示为一张独立卡片，并在输入框旁放置一个小型记忆统计面板。关键在于把 `stream.toolCalls` 中的每个条目与触发它的 AI 消息对应起来：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { ToolCallWithResult, DefaultToolCall } from "@langchain/react";

function Message({ message, toolCalls }: {
  message: AIMessage,
  toolCalls: ToolCallWithResult[]
}) {
  const messageToolCalls = toolCalls.filter((tc) =>
    message.tool_calls?.some((call) => call.id === tc.call.id),
  );

  return (
    <div>
      {message.text && <p>{message.text}</p>}
      {messageToolCalls.map((tc) => (
        <HeadlessToolCard key={tc.call.id} toolCall={tc} />
      ))}
    </div>
  );
}
```

配合[工具调用](https://docs.langchain.com/oss/javascript/langchain/frontend/tool-calling.md)中的界面模式，可把每次工具调用的结果渲染为专用卡片，而不必直接显示原始 JSON。

## 使用场景 {#use-cases}

如果任务依赖只有客户端才有的 API 或数据，请使用无头工具，例如：

* IndexedDB 或 `localStorage` 中的本地记忆
* 地理定位、剪贴板、摄像头和文件选择器等设备 API
* 画布、音频等浏览器专用的渲染能力
* 必须留在用户设备上的隐私敏感数据
* 需要直接访问前端内存状态的界面操作

## 最佳实践 {#best-practices}

* 保持工具功能单一、类型明确。优先采用多个专用工具，避免使用一个能“运行任意浏览器代码”的通用工具。
* 返回可序列化为 JSON 的结果。不要返回 DOM 节点、文件句柄或其他不可序列化的浏览器对象。
* 共享定义，分离实现。智能体和客户端使用一致的工具名称与模式，但浏览器 API 只能由客户端加载。
* 在界面中展示工具状态。利用 `stream.toolCalls` 和 `onTool` 显示等待完成、成功和失败的状态。
* 必要时增加人工审核。对于客户端上的敏感操作，将此模式与[人工介入](https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop.md)搭配使用。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/headless-tools.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
