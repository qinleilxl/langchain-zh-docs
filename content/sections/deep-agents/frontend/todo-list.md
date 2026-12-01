---
title: "Todo list"
titleZh: "待办列表"
source: "https://docs.langchain.com/oss/python/deepagents/frontend/todo-list"
descriptionZh: "将智能体状态同步到实时待办列表，跟踪任务进度。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 待办列表

> 将智能体状态同步到实时待办列表，跟踪任务进度。

与智能体交互并不一定都是聊天。有时智能体在执行一项多步骤计划，
此时实时更新的**待办列表**更适合展示进度。
深度智能体的待办列表模式会读取一个 `todos` 数组，
数据直接来自智能体状态。
随着计划推进渲染各条目的当前状态。这是一个进度面板，
构建在和聊天界面相同的 `useStream` 钩子之上。它表明，智能体状态可以用于构建各种界面，
也可以用于消息气泡以外的展示。

## 工作原理 {#how-it-works}

启用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware) 后，深度智能体可以公开一个 **`todos` 状态** 通道。该中间件添加 `write_todos` 工具，并在智能体执行计划时持久化任务进度。执行过程中，
智能体依次将各待办事项的状态从 `"pending"` 更新为 `"in_progress"`，再更新为 `"completed"`。
[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 钩子通过 `stream.values.todos` 提供这一状态，
界面会随状态变化重新渲染。

> [!NOTE]
>
> 任务规划需要主动启用。不使用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware) 时，不会有 `stream.values.todos`。参见[任务规划](https://docs.langchain.com/oss/python/deepagents/overview.md#task-planning)。

流程如下：

1. 用户提交请求。
2. 智能体创建计划，并向自身状态中的 `todos` 写入待办事项。
3. 智能体逐一执行待办事项，其状态依次变为 `pending` →
   `in_progress` → `completed`。
4. `stream.values.todos` 随智能体的进度实时更新。
5. 界面根据最新状态重新渲染待办列表。

## 设置 `useStream` {#setting-up-usestream}

在智能体中启用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[TodoListMiddleware()],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[TodoListMiddleware()],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[TodoListMiddleware()],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[TodoListMiddleware()],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[TodoListMiddleware()],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[TodoListMiddleware()],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[TodoListMiddleware()],
)
```

然后使用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 连接该智能体，
从 `stream.values` 读取 `todos`。

> [!NOTE]
>
> 代码示例用 `useStream<typeof myAgent>` 保证流状态的类型安全。参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的类型推断说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

const AGENT_URL = "http://localhost:2024";

export function TodoAgent() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_todo_list",
  });

  const todos = stream.values?.todos ?? [];

  return (
    <div>
      <TodoList todos={todos} />
      {stream.messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { computed } from "vue";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "deep_agent_todo_list",
});

const todos = computed(() => stream.values.value?.todos ?? []);
</script>

<template>
  <div>
    <TodoList :todos="todos" />
    <Message
      v-for="msg in stream.messages.value"
      :key="msg.id"
      :message="msg"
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
    assistantId: "deep_agent_todo_list",
  });

  const todos = $derived(stream.values?.todos ?? []);
</script>

<div>
  <TodoList {todos} />
  {#each stream.messages as msg (msg.id)}
    <Message message={msg} />
  {/each}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component, computed } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-todo-agent",
  template: `
    <div>
      <app-todo-list [todos]="todos()" />
      @for (msg of stream.messages(); track msg.id) {
        <app-message [message]="msg" />
      }
    </div>
  `,
})
export class TodoAgentComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_todo_list",
  });

  todos = computed(() => this.stream.values()?.todos ?? []);
}
```

## 构建 TodoList 组件 {#building-the-todolist-component}

待办列表为每个条目显示状态图标，
并用颜色和样式表示当前状态：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TodoList({ todos }: { todos: Todo[] }) {
  const completed = todos.filter((t) => t.status === "completed").length;
  const percentage = todos.length
    ? Math.round((completed / todos.length) * 100)
    : 0;

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Agent Progress</h2>
        <span className="text-sm text-gray-500">
          {completed}/{todos.length} tasks
        </span>
      </div>

      <ProgressBar percentage={percentage} />

      <ul className="mt-4 space-y-2">
        {todos.map((todo, i) => (
          <TodoItem key={i} todo={todo} />
        ))}
      </ul>
    </div>
  );
}
```

## 进度条 {#progress-bar}

图形化进度条能让用户一眼看出完成了多少：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function ProgressBar({ percentage }: { percentage: number }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Progress</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-green-500 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
```

## 展示单项待办 {#individual-todo-items}

每个条目都有状态图标，并用颜色区分文本状态。
已完成的任务则显示删除线：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TodoItem({ todo }: { todo: Todo }) {
  const config = {
    pending: {
      icon: "○",
      textClass: "text-gray-600",
      bgClass: "bg-gray-50",
      iconClass: "text-gray-400",
    },
    in_progress: {
      icon: "◉",
      textClass: "text-amber-800",
      bgClass: "bg-amber-50 border-amber-200",
      iconClass: "text-amber-500 animate-pulse",
    },
    completed: {
      icon: "✓",
      textClass: "text-green-800 line-through",
      bgClass: "bg-green-50 border-green-200",
      iconClass: "text-green-500",
    },
  };

  const style = config[todo.status];

  return (
    <li
      className={`flex items-start gap-3 rounded-md border px-3 py-2 ${style.bgClass}`}
    >
      <span className={`mt-0.5 text-lg leading-none ${style.iconClass}`}>
        {style.icon}
      </span>
      <span className={`text-sm ${style.textClass}`}>{todo.content}</span>
    </li>
  );
}
```

`in_progress` 图标使用 `animate-pulse` 动画，
提醒用户这是当前正在执行的任务。

## 计算进度 {#calculating-progress}

直接从待办数组计算进度指标：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const todos = stream.values?.todos ?? [];

const completed = todos.filter((t) => t.status === "completed").length;
const inProgress = todos.filter((t) => t.status === "in_progress").length;
const pending = todos.filter((t) => t.status === "pending").length;
const percentage = todos.length
  ? Math.round((completed / todos.length) * 100)
  : 0;
```

智能体修改状态时，这些数值也会实时更新，
让进度条和计数器保持同步。

## 与聊天消息结合 {#combining-with-chat-messages}

待办列表可以和常规聊天界面搭配使用。一种实用的布局是
将列表放在常驻侧栏或顶部面板，
下方显示聊天消息：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TodoAgentLayout() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "deep_agent_todo_list",
  });

  const todos = stream.values?.todos ?? [];

  return (
    <div className="flex h-screen flex-col">
      {todos.length > 0 && (
        <div className="border-b bg-gray-50 p-4">
          <TodoList todos={todos} />
        </div>
      )}

      <main className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-2xl space-y-4">
          {stream.messages.map((msg) => (
            <Message key={msg.id} message={msg} />
          ))}
        </div>
      </main>

      <ChatInput
        onSubmit={(text) =>
          stream.submit({ messages: [{ type: "human", content: text }] })
        }
        isLoading={stream.isLoading}
      />
    </div>
  );
}
```

> [!TIP]
>
> 仅在 `todos.length > 0` 时显示待办列表。智能体创建计划前没有可显示的内容，
> 显示空组件会占用不必要的空间。

## 使用场景 {#use-cases}

只要智能体在执行有明确结构的计划，
就可以使用待办列表模式：

* **项目规划**：智能体将项目拆成任务，
  再按顺序完成。
* **研究流程**：将每个研究问题列为一项待办，
  由智能体逐项调查并完成。
* **数据处理**：为数据摄取、校验、转换和导出等步骤
  分别创建待办事项。
* **引导设置**：智能体逐一执行设置步骤，
  每配置好一项服务就标记完成。
* **报告生成**：将报告工作拆成收集数据、分析趋势、
  撰写总结和设置输出格式等待办事项。

## 处理空状态和加载状态 {#handling-empty-and-loading-states}

在智能体尚未创建计划时，处理好初始状态：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function TodoList({ todos, isLoading }: { todos: Todo[]; isLoading: boolean }) {
  if (todos.length === 0 && !isLoading) {
    return null;
  }

  if (todos.length === 0 && isLoading) {
    return (
      <div className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="animate-spin">⟳</span>
          Agent is creating a plan...
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      {/* ... full todo list rendering */}
    </div>
  );
}
```

## 最佳实践 {#best-practices}

* **将待办列表放在醒目位置。** 对于按计划工作的智能体，
  这是主要进度指示器。不要让用户必须滚动才能看到它。
* **为状态变化添加动画。** 平滑的过渡可以让界面反馈看起来更及时。
  可对背景色、文本装饰和
  不透明度应用 CSS 过渡。
* **只突出显示一个 `in_progress` 条目。** 智能体通常一次处理一项任务。
  如果多个条目都显示为 `in_progress`，界面容易显得杂乱。
  可以只给第一项添加脉动动画。
* **折叠或淡化已完成条目。** 随着列表变长，
  已完成条目的参考价值降低。降低其视觉权重，
  让用户专注尚在进行的工作。
* **显示完成百分比。** “已完成 67%” 这样的数字
  直观易懂，即使隔着一定距离也容易辨认。
* **让待办列表保持同步。** `stream.values` 会响应状态变化，
  所以待办列表自动保持最新。无需添加手动轮询
  或刷新逻辑。

## 相关 LangChain 指南 {#related-langchain-guides}

待办列表模式是 LangChain 渲染结构化智能体状态的一种特例。
下列指南介绍了适合搭配
按计划工作的智能体使用的技术：

<Card title="结构化输出" href="https://docs.langchain.com/oss/python/langchain/frontend/structured-output.md" icon="external-link" rich>
使用自定义界面组件替代纯文本，渲染各种结构化智能体状态，包括但不限于待办列表。
</Card>

<Card title="接入和重新接入流" href="https://docs.langchain.com/oss/python/langchain/frontend/join-rejoin.md" icon="external-link" rich>
页面刷新或切换标签页后重新接入正在执行的计划，不丢失进度。
</Card>

<Card title="消息队列" href="https://docs.langchain.com/oss/python/langchain/frontend/message-queues.md" icon="external-link" rich>
智能体还在执行当前计划时，为后续任务排队。
</Card>

<Card title="人在回路" href="https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop.md" icon="external-link" rich>
智能体需要用户批准或输入时，暂停计划执行，并在处理后恢复。
</Card>

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/frontend/todo-list.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
