---
title: "assistant-ui"
titleZh: "assistant-ui"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/assistant-ui"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# assistant-ui

> 通过 `useStream` 接入具有完整运行时的无界面（Headless）React AI 对话框架。

[assistant-ui](https://www.assistant-ui.com/) 是用于 AI 对话的无界面 React 框架。它提供线程管理、消息分支、附件处理等完整运行时功能，并通过 `useExternalStoreRuntime` 适配器连接到 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)。

> [!TIP]
>
> 克隆并运行[完整的 assistant-ui 示例](https://github.com/langchain-ai/langgraphjs/tree/main/examples/assistant-ui-claude)，查看如何用 `useExternalStoreRuntime` 将 Claude 风格的对话界面接到 LangChain 智能体。

## 工作原理 {#how-it-works}

1. **使用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接收流。** 连接智能体，获取响应式消息、加载状态以及提交和取消的回调。
2. **使用 `useExternalStoreRuntime` 适配。** 将 `BaseMessage[]` 转换成 `ThreadMessageLike[]`，以便 assistant-ui 的运行时读取 `stream.messages`。
3. **提供运行时。** 用 `AssistantRuntimeProvider` 包裹界面，再渲染任意 assistant-ui 线程组件。

## 安装 {#installation}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add @assistant-ui/react @assistant-ui/react-markdown
```

## 接入 `useStream` {#wiring-usestream}

`useExternalStoreRuntime` 适配器将 `stream.messages` 接入 assistant-ui 的运行时。把它传给 `AssistantRuntimeProvider`，再渲染所需的线程组件：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useCallback, useMemo } from "react";
import {
  AssistantRuntimeProvider,
  useExternalStoreRuntime,
  type AppendMessage,
  type ThreadMessageLike,
} from "@assistant-ui/react";
import { useStream } from "@langchain/react";
import { Thread } from "@assistant-ui/react";

export function Chat() {
  const stream = useStream({
    apiUrl: "http://localhost:2024",
    assistantId: "claude",
  });

  const onNew = useCallback(
    async (message: AppendMessage) => {
      const text = message.content
        .filter((c) => c.type === "text")
        .map((c) => c.text)
        .join("");
      await stream.submit({ messages: [{ type: "human", content: text }] });
    },
    [stream],
  );

  // Convert LangChain messages to assistant-ui's ThreadMessageLike format
  const messages = useMemo(
    () => toThreadMessages(stream.messages),
    [stream.messages],
  );

  const runtime = useExternalStoreRuntime<ThreadMessageLike>({
    messages,
    onNew,
    onCancel: () => stream.stop(),
    convertMessage: (m) => m,
  });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread />
    </AssistantRuntimeProvider>
  );
}
```

### 转换消息 {#converting-messages}

`toThreadMessages` 将 LangChain 的 `BaseMessage[]` 转换成 assistant-ui 所需的 `ThreadMessageLike[]`。分别处理用户、AI 和工具消息，并转换内容块、工具调用和推理词元：

```tsx expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { AIMessage, HumanMessage, ToolMessage, type BaseMessage } from "langchain";
import type { ThreadMessageLike } from "@assistant-ui/react";

export function toThreadMessages(messages: BaseMessage[]): ThreadMessageLike[] {
  const result: ThreadMessageLike[] = [];

  for (const msg of messages) {
    if (HumanMessage.isInstance(msg)) {
      result.push({
        role: "user",
        content: [{ type: "text", text: msg.text }],
      });
    } else if (AIMessage.isInstance(msg)) {
      const parts: ThreadMessageLike["content"] = [];

      // Reasoning tokens
      const reasoning = msg.contentBlocks.find((block) => block.type === "reasoning")?.reasoning;
      if (reasoning) parts.push({ type: "reasoning", text: reasoning });

      // Tool calls
      for (const tc of msg.tool_calls ?? []) {
        parts.push({
          type: "tool-call",
          toolCallId: tc.id ?? "",
          toolName: tc.name,
          args: tc.args,
        });
      }

      // Text response
      const text = msg.text;
      if (text) parts.push({ type: "text", text });

      result.push({ role: "assistant", content: parts });
    } else if (ToolMessage.isInstance(msg)) {
      // Attach tool results to the preceding assistant message
      const last = result[result.length - 1];
      if (last?.role === "assistant") {
        for (const part of last.content) {
          if (
            part.type === "tool-call" &&
            part.toolCallId === msg.tool_call_id
          ) {
            (part as { result?: string }).result = msg.text;
          }
        }
      }
    }
  }

  return result;
}
```

## 自定义线程界面 {#customizing-the-thread-ui}

`<Thread />` 提供完整的默认线程界面，包括消息列表、消息编辑区和滚动管理。可以覆盖组件插槽，对各个部分单独定制：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Thread, ThreadMessages, Composer } from "@assistant-ui/react";

function CustomThread() {
  return (
    <Thread.Root>
      <ThreadMessages
        components={{
          UserMessage: MyUserMessage,
          AssistantMessage: MyAssistantMessage,
          ToolFallback: MyToolCard,
        }}
      />
      <Composer />
    </Thread.Root>
  );
}
```

## 最佳实践 {#best-practices}

- **缓存消息转换结果。** 用 `useMemo` 包裹 `toThreadMessages(stream.messages)`，避免每次渲染都重新转换。
- **支持附件。** 用 `CompositeAttachmentAdapter` 搭配 `SimpleImageAttachmentAdapter` 来上传图片；其他文件类型可添加自定义适配器。
- **使用消息分支。** assistant-ui 通过 `MessageBranch` 内置了消息分支。在需要从 LangGraph 检查点创建分支时，编辑消息需搭配 `useMessageMetadata` 和 `forkFrom`。
- **持久化线程。** 通过 `onThreadId` 保存 `threadId`。页面加载时把它传回 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)，assistant-ui 就能重连到同一线程。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/integrations/assistant-ui.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
