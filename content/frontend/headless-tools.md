---
title: "Headless tools"
titleZh: "无界面工具"
source: https://docs.langchain.com/oss/python/langchain/frontend/headless-tools
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找其他页面。

# 无界面工具

> 在客户端实现无界面工具，以调用浏览器或设备 API

无界面工具让智能体能够调用那些必须在用户应用中执行的工具。智能体看到的仍是常规工具定义，但具体实现在前端，可以访问 IndexedDB、地理位置、剪贴板、Canvas 和文件选择器等客户端 API。

当数据应保留在用户设备上时，这种模式尤其有用。本页的演练示例使用 IndexedDB 实现一组简单的浏览器记忆工具，另有一个完全在客户端运行的地理位置工具。

## 无界面工具的工作原理 {#how-headless-tools-work}

无界面工具把工具定义与只能在浏览器中运行的实现分开：

1. 在智能体上注册一个立即调用 `interrupt()` 的工具，把实际执行交给前端。
2. 在前端定义中使用相同的工具名称和参数字段。
3. 用 `.implement(...)` 实现对应的前端工具，并传给 `useStream({ tools: [...] })`。
4. 智能体调用到匹配的工具时，由客户端执行操作，并用工具结果恢复中断的运行。

## 在智能体上注册工具 {#register-the-tool-on-the-agent}

演练示例定义了一组使用同一模式的客户端工具：智能体公开工具定义，前端负责实际执行。

先在服务端定义会立即调用 `interrupt()` 的常规工具，再在前端的 `tools.ts` 文件中定义同名工具和相同的参数字段。

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any

from langchain.agents import create_agent
from langchain.tools import ToolRuntime, tool
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import interrupt
from pydantic import BaseModel


class MemoryPutInput(BaseModel):
    key: str
    value: Any


class MemoryGetInput(BaseModel):
    key: str


class GeolocationGetInput(BaseModel):
    save: bool = True


def _interrupt_for_client(
    tool_name: str,
    args: dict[str, Any],
    runtime: ToolRuntime,
) -> Any:
    return interrupt({
        "type": "tool",
        "tool_call": {
            "id": runtime.tool_call_id,
            "name": tool_name,
            "args": args,
        },
    })


@tool(
    "memory_put",
    description="Store a memory in the user's browser.",
    args_schema=MemoryPutInput,
)
def memory_put(key: str, value: Any, runtime: ToolRuntime) -> Any:
    return _interrupt_for_client(
        "memory_put",
        {"key": key, "value": value},
        runtime,
    )


@tool(
    "memory_get",
    description="Look up a memory stored in the user's browser.",
    args_schema=MemoryGetInput,
)
def memory_get(key: str, runtime: ToolRuntime) -> Any:
    return _interrupt_for_client("memory_get", {"key": key}, runtime)


@tool(
    "geolocation_get",
    description="Get the user's current location from the browser.",
    args_schema=GeolocationGetInput,
)
def geolocation_get(runtime: ToolRuntime, save: bool = True) -> Any:
    return _interrupt_for_client(
        "geolocation_get",
        {"save": save},
        runtime,
    )

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[memory_put, memory_get, geolocation_get],
    checkpointer=MemorySaver(),
)
```

每个工具都会带着前端可处理的结构化数据触发中断，并在运行恢复时返回传入的值。客户端使用相同的工具名称和参数架构，前端就能绑定对应实现。

```ts tools.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { tool } from "langchain";

// Mirror the Python tool names and schemas on the client.
export const memoryPut = tool({
  name: "memory_put",
  description: "Store a memory in the user's browser.",
  schema: z.object({
    key: z.string(),
    value: z.unknown(),
  }),
});

export const memoryGet = tool({
  name: "memory_get",
  description: "Look up a memory stored in the user's browser.",
  schema: z.object({
    key: z.string(),
  }),
});

export const geolocationGet = tool({
  name: "geolocation_get",
  description: "Get the user's current location from the browser.",
  schema: z.object({
    save: z.boolean().optional(),
  }),
});
```

## 实现浏览器端行为 {#implement-the-browser-behavior}

把只能在客户端运行的逻辑放进单独的模块，然后用 `.implement(...)` 绑定。完整的演练示例封装了更完善的 IndexedDB 存储，支持搜索、列出记录、过期处理和删除。以下代码展示了它的基本结构：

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

把已实现的工具传给 `useStream`。智能体发出匹配的工具调用时，钩子就会执行客户端的实现并恢复运行。

定义一个与智能体状态架构相匹配的 TypeScript 接口，将它作为类型参数传给 `useStream`，以便安全地读取状态值：

```ts types.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export interface AgentState {
  messages: BaseMessage[];
}
```

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

import { geolocationGet, memoryGet, memoryPut } from "./impl";
import type { AgentState } from "./types";

const AGENT_URL = "http://localhost:2024";

export function Chat() {
  const stream = useStream<AgentState>({
    apiUrl: AGENT_URL,
    assistantId: "headless_tools",
    tools: [memoryPut, memoryGet, geolocationGet],
  });

  return <ChatView messages={stream.messages} toolCalls={stream.toolCalls} />;
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";

import { geolocationGet, memoryGet, memoryPut } from "./impl";
import type { AgentState } from "./types";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<AgentState>({
  apiUrl: AGENT_URL,
  assistantId: "headless_tools",
  tools: [memoryPut, memoryGet, geolocationGet],
});
</script>

<template>
  <ChatView
    :messages="stream.messages.value"
    :tool-calls="stream.toolCalls.value"
  />
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  import { geolocationGet, memoryGet, memoryPut } from "./impl";
  import type { AgentState } from "./types";

  const AGENT_URL = "http://localhost:2024";

  const { messages, toolCalls } = useStream<AgentState>({
    apiUrl: AGENT_URL,
    assistantId: "headless_tools",
    tools: [memoryPut, memoryGet, geolocationGet],
  });
</script>

<ChatView messages={$messages} toolCalls={$toolCalls} />
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { useStream } from "@langchain/angular";

import { geolocationGet, memoryGet, memoryPut } from "./impl";
import type { AgentState } from "./types";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-chat",
  template: `
    <app-chat-view
      [messages]="stream.messages()"
      [toolCalls]="stream.toolCalls()"
    />
  `,
})
export class ChatComponent {
  stream = useStream<AgentState>({
    apiUrl: AGENT_URL,
    assistantId: "headless_tools",
    tools: [memoryPut, memoryGet, geolocationGet],
  });
}
```

## 内联显示工具活动 {#render-tool-activity-inline}

演练示例把每次记忆操作或地理位置查询渲染为独立的卡片，并在输入框旁显示一个简洁的记忆统计面板。关键是把 `stream.toolCalls` 中的每个条目匹配到触发它的 AI 消息：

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

这可以与[工具调用](https://docs.langchain.com/oss/python/langchain/frontend/tool-calling.md)中的界面模式配合使用，让每个工具结果以专用卡片呈现，而非直接显示原始 JSON。

## 使用场景 {#use-cases}

如果任务依赖仅能在客户端访问的 API 或数据，可以采用无界面工具，例如：

* 存储在 IndexedDB 或 `localStorage` 中的本地记忆。
* 地理位置、剪贴板、摄像头或文件选择器等设备 API。
* Canvas、音频或其他只能在浏览器中运行的渲染功能。
* 应保留在用户设备上的隐私敏感数据。
* 必须直接访问前端内存状态的界面操作。

## 最佳实践 {#best-practices}

* **让工具职责单一并提供类型。** 与其提供能运行任意浏览器代码的通用工具，不如定义多个用途明确的工具。
* **返回可序列化为 JSON 的结果。** 不要返回 DOM 节点、文件句柄等无法序列化的浏览器对象。
* **共享定义，分离实现。** 智能体和客户端应使用相同的工具名称和参数架构，但只有客户端需要加载浏览器 API。
* **在界面中显示工具状态。** 使用 `stream.toolCalls` 和 `onTool` 展示等待、成功和错误状态。
* **有需要时加入人工审核。** 对于敏感的客户端操作，可结合[人在回路](https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md)模式。

***

可通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs.md)接入你使用的智能体，获取实时回答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/headless-tools.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
