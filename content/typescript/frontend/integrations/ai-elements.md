---
title: "AI Elements"
titleZh: "AI Elements"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/ai-elements"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# AI Elements

> 使用 `useStream` 和基于 shadcn/ui 的可组合组件，搭建 AI 对话界面。

[AI Elements](https://elements.ai-sdk.dev/) 是基于 shadcn/ui 的组件库，专为 AI 对话界面设计。`Conversation`、`Message`、`Tool`、`Reasoning` 和 `PromptInput` 等组件可以直接加入任意 React 项目，只需少量代码就能接入 `stream.messages`。

> [!TIP]
>
> 克隆并运行[完整的 AI Elements 示例](https://github.com/langchain-ai/langgraphjs/tree/main/examples/ai-elements)，可以在可运行的项目中查看工具调用渲染、推理内容展示和消息流式输出。

## 工作原理 {#how-it-works}

1. **以源文件形式安装组件。** AI Elements 的命令行工具会遵循 shadcn/ui 组件注册表的方式，把组件源码加入你的项目。
2. **将消息映射到组件。** 遍历 `stream.messages`，把 `HumanMessage` 实例渲染为用户消息气泡，把 `AIMessage` 实例渲染为助手回复。
3. **组合出更完整的界面。** 使用 `<Tool>` 包裹工具调用，用 `<Reasoning>` 包裹推理内容，最外层使用 `<Conversation>` 管理滚动。

## 安装 {#installation}

通过命令行安装 AI Elements 组件。工具会把可直接编辑的源文件加入项目：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install @langchain/react
npx ai-elements@latest add conversation message prompt-input tool reasoning suggestion
```

## 接入 `useStream` {#wiring-usestream}

从 `stream.messages` 直接渲染 AI Elements 组件。每一种 LangChain `BaseMessage` 都有相应的显示方式：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { HumanMessage, AIMessage } from "langchain";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  Tool,
  ToolHeader,
  ToolContent,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import {
  Reasoning,
  ReasoningTrigger,
  ReasoningContent,
} from "@/components/ai-elements/reasoning";
import {
  PromptInput,
  PromptInputBody,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";

function getReasoningText(msg: AIMessage) {
  return msg.contentBlocks.find((block) => block.type === "reasoning")?.reasoning ?? "";
}

function getTextContent(msg: AIMessage) {
  return msg.text;
}

function getToolCalls(msg: AIMessage) {
  return (msg.tool_calls ?? []).map((tc) => ({
    id: tc.id,
    name: tc.name,
    args: tc.args,
    state: "input-available" as const,
  }));
}

export function Chat() {
  const stream = useStream({
    apiUrl: "http://localhost:2024",
    assistantId: "ai_elements",
  });

  return (
    <div className="flex flex-col h-dvh">
      <Conversation className="flex-1">
        <ConversationContent>
          {stream.messages.map((msg, i) => {
            if (HumanMessage.isInstance(msg)) {
              return (
                <Message key={i} from="user">
                  <MessageContent>{msg.text}</MessageContent>
                </Message>
              );
            }
            if (AIMessage.isInstance(msg)) {
              return (
                <div key={i}>
                  {/* Reasoning block (shows when model emits thinking tokens) */}
                  <Reasoning>
                    <ReasoningTrigger />
                    <ReasoningContent>{getReasoningText(msg)}</ReasoningContent>
                  </Reasoning>

                  {/* Inline tool calls with input/output display */}
                  {getToolCalls(msg).map((tc) => (
                    <Tool key={tc.id} defaultOpen>
                      <ToolHeader type={`tool-${tc.name}`} state={tc.state} />
                      <ToolContent>
                        <ToolInput input={tc.args} />
                        {tc.output && (
                          <ToolOutput output={tc.output} errorText={undefined} />
                        )}
                      </ToolContent>
                    </Tool>
                  ))}

                  {/* Streamed text response */}
                  <Message from="assistant">
                    <MessageContent>
                      <MessageResponse>{getTextContent(msg)}</MessageResponse>
                    </MessageContent>
                  </Message>
                </div>
              );
            }
          })}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <PromptInput
        onSubmit={({ text }) =>
          stream.submit({ messages: [{ type: "human", content: text }] })
        }
      >
        <PromptInputBody>
          <PromptInputTextarea placeholder="Ask me something..." />
        </PromptInputBody>
        <PromptInputFooter>
          <PromptInputSubmit
            status={stream.isLoading ? "streaming" : "ready"}
          />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}
```

## 最佳实践 {#best-practices}

- **按需编辑组件源码。** 组件作为源码加入项目，不是外部包依赖，所以无需创建派生仓库就能修改。
- **用 `MessageResponse` 渲染流式内容。** 它可以正确处理尚未完整输出的词元；流式输出过程中，不要直接渲染原始消息内容。
- **外层使用 `Conversation`。** 它会处理滚动，让新消息进入视野。
- **通过 `isInstance` 判断消息类型。** 使用 `HumanMessage.isInstance(msg)` 和 `AIMessage.isInstance(msg)`，不要检查 `msg.getType()`，以便 TypeScript 正确收窄类型。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/integrations/ai-elements.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
