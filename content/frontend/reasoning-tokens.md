---
title: Reasoning tokens
titleZh: 推理词元
source: https://docs.langchain.com/oss/python/langchain/frontend/reasoning-tokens
status: translated
---

# 推理词元

> 用可折叠区域展示模型返回的思考或推理内容。

支持推理的模型可以将推理相关内容与最终回答分开，作为结构化内容块返回。例如，OpenAI GPT-5 和启用了扩展思考（Extended thinking）的 Anthropic Claude 提供与推理有关的输出。界面可以单独展示这一部分，帮助用户理解模型是如何得出回复的。

> [!NOTE]
>
> **译注：** “推理块”指提供商通过 API 公开的内容，不一定是模型的原始思维链。例如，[OpenAI Responses API](https://developers.openai.com/api/docs/guides/reasoning#reasoning-summaries) 可以返回推理摘要，原始推理词元不会公开。

## 什么是推理词元（Reasoning tokens）？ {#what-are-reasoning-tokens}

支持推理输出的模型处理提示时，可将返回内容分成两类：

1. **推理块（Reasoning blocks）。** 展示提供商公开的推理信息，例如问题的拆解、分析步骤或推理摘要。
2. **文本块（Text blocks）。** 展示最终给用户的回复。

这两类内容都是 `AIMessage` 中带类型的内容块，可以通过 `contentBlocks` 属性读取：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// Reasoning block
{ type: "reasoning", reasoning: "Let me think about this step by step..." }

// Text block
{ type: "text", text: "The answer is 42." }
```

> [!NOTE]
>
> 并非所有模型都会返回推理词元或推理块。本模式仅适用于能够输出扩展思考相关信息或推理内容的模型。一般的聊天模型只返回文本块。

## 使用场景 {#use-cases}

- **透明度。** 向用户呈现可公开的推理过程，帮助他们理解回答的来由。
- **调试。** 检查返回的推理信息，定位出错环节。
- **教育工具。** 展示 AI 如何入手解决问题，帮助学生学习解题思路。
- **决策支持。** 让领域专家核对建议的推理依据。
- **质量保证。** 在受监管行业中，把公开的推理信息作为合规审查的参考。

## 提取推理块和文本块 {#extracting-reasoning-and-text-blocks}

`AIMessage` 上的 `contentBlocks` 数组按生成顺序保存所有内容块。按 `type` 筛选，可以分离推理和正文：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { AIMessage } from "langchain";

function extractBlocks(msg: AIMessage) {
  const reasoningBlocks = msg.contentBlocks
    .filter((b) => b.type === "reasoning")
    .map((b) => b.reasoning);

  const textBlocks = msg.contentBlocks
    .filter((b) => b.type === "text")
    .map((b) => b.text);

  return {
    reasoning: reasoningBlocks.join(""),
    text: textBlocks.join(""),
  };
}
```

同一条消息可以包含多个推理块。例如，模型可能先暂停推理并输出一段文本，然后继续推理。将这些块合并，即可查看这条消息中返回的所有推理内容。

## 从 `useStream` 获取消息 {#accessing-messages-from-usestream}

用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 连接支持推理的智能体，在对话界面中遍历 `stream.messages`。使用 `HumanMessage.isInstance` 和 `AIMessage.isInstance` 区分消息类型，然后把每条助手消息交给读取 `contentBlocks` 的组件，在组件中分离推理与正文。当 `stream.isLoading` 为真时，给最后一条消息设置 `isStreaming`，让思考区域跟随到达的词元更新。

> [!NOTE]
>
> 示例使用 `useStream<typeof myAgent>` 实现流状态的类型检查。参见 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的类型推断说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { AIMessage, HumanMessage } from "langchain";

function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "reasoning",
  });

  return (
    <div className="messages">
      {stream.messages.map((msg, i) => {
        if (HumanMessage.isInstance(msg)) {
          return <HumanBubble key={i} text={msg.text} />;
        }
        if (AIMessage.isInstance(msg)) {
          return (
            <AIResponse
              key={i}
              message={msg}
              isStreaming={stream.isLoading && i === stream.messages.length - 1}
            />
          );
        }
        return null;
      })}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { AIMessage, HumanMessage } from "langchain";

const stream = useStream<typeof myAgent>({
  apiUrl: "http://localhost:2024",
  assistantId: "reasoning",
});
</script>

<template>
  <div class="messages">
    <template v-for="(msg, i) in stream.messages.value" :key="i">
      <HumanBubble v-if="HumanMessage.isInstance(msg)" :text="msg.text" />
      <AIResponse
        v-else-if="AIMessage.isInstance(msg)"
        :message="msg"
        :isStreaming="stream.isLoading.value && i === stream.messages.value.length - 1"
      />
    </template>
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";
  import { AIMessage, HumanMessage } from "langchain";

  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "reasoning",
  });
</script>

<div class="messages">
  {#each stream.messages as msg, i}
    {#if HumanMessage.isInstance(msg)}
      <HumanBubble text={msg.text} />
    {:else if AIMessage.isInstance(msg)}
      <AIResponse
        message={msg}
        isStreaming={stream.isLoading && i === stream.messages.length - 1}
      />
    {/if}
  {/each}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";
import { AIMessage, HumanMessage } from "langchain";

@Component({
  selector: "app-chat",
  template: `
    <div class="messages">
      @for (msg of stream.messages(); track $index) {
        @if (isHuman(msg)) {
          <human-bubble [text]="msg.text" />
        } @else if (isAI(msg)) {
          <ai-response
            [message]="msg"
            [isStreaming]="stream.isLoading() && $index === stream.messages().length - 1"
          />
        }
      }
    </div>
  `,
})
export class ChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "reasoning",
  });

  isHuman = HumanMessage.isInstance;
  isAI = AIMessage.isInstance;
}
```

## 构建 `ThinkingBubble` 组件 {#building-a-thinkingbubble-component}

`ThinkingBubble`（思考气泡）把推理内容放入一个样式独立、可折叠的容器。用户可以展开它查看返回的推理内容，也可以将其折叠，专注阅读最终回答。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useState } from "react";

function ThinkingBubble({
  reasoning,
  isStreaming,
}: {
  reasoning: string;
  isStreaming: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const charCount = reasoning.length;
  const previewLength = 120;
  const preview =
    reasoning.length > previewLength
      ? reasoning.slice(0, previewLength) + "..."
      : reasoning;

  return (
    <div className="thinking-bubble">
      <button
        className="thinking-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span className="thinking-icon">
          {isStreaming ? (
            <span className="thinking-spinner" />
          ) : (
            "💭"
          )}
        </span>
        <span className="thinking-label">
          {isStreaming ? "Thinking..." : `Thought process (${charCount} chars)`}
        </span>
        <span className={`chevron ${isExpanded ? "expanded" : ""}`}>▶</span>
      </button>

      {isExpanded && (
        <div className="thinking-content">
          <pre>{reasoning}</pre>
        </div>
      )}

      {!isExpanded && !isStreaming && (
        <div className="thinking-preview">{preview}</div>
      )}
    </div>
  );
}
```

## 渲染完整的 AI 回复 {#rendering-the-complete-ai-response}

将 `ThinkingBubble` 与普通文本气泡组合成一个 `AIResponse` 组件：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function AIResponse({
  message,
  isStreaming,
}: {
  message: AIMessage;
  isStreaming: boolean;
}) {
  const reasoningBlocks = message.contentBlocks
    .filter((b) => b.type === "reasoning")
    .map((b) => b.reasoning)
    .join("");

  const textBlocks = message.contentBlocks
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("");

  const hasReasoning = reasoningBlocks.length > 0;
  const hasText = textBlocks.length > 0;

  const isReasoningPhase = isStreaming && !hasText;
  const isTextPhase = isStreaming && hasText;

  return (
    <div className="ai-response">
      {hasReasoning && (
        <ThinkingBubble
          reasoning={reasoningBlocks}
          isStreaming={isReasoningPhase}
        />
      )}
      {hasText && (
        <div className="ai-text-bubble">
          <p>{textBlocks}</p>
          {isTextPhase && <span className="cursor-blink">▊</span>}
        </div>
      )}
    </div>
  );
}
```

## 处理特殊情况 {#handling-edge-cases}

### 没有推理内容的消息 {#messages-without-reasoning}

不是每条 AI 消息都有推理块。若 `contentBlocks` 只包含文本块，只渲染普通消息气泡即可，不必显示 `ThinkingBubble`。

### 空推理块 {#empty-reasoning-blocks}

有些模型会产生用作占位的空推理块。将它们过滤掉：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const meaningfulReasoning = message.contentBlocks
  .filter((b) => b.type === "reasoning" && b.reasoning.trim().length > 0);
```

### 推理与正文多次交替 {#multiple-reasoning-text-cycles}

一条消息中的推理块与文本块可能交替出现。如果要保留这一顺序，请按顺序遍历 `contentBlocks`，不要先按类型分组：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
message.contentBlocks.forEach((block) => {
  if (block.type === "reasoning") {
    // Render ThinkingBubble
  } else if (block.type === "text") {
    // Render text paragraph
  }
});
```

## 最佳实践 {#best-practices}

- **默认折叠。** 让用户按需展开推理内容。
- **显示字符数。** 让用户快速了解推理区有多长。
- **让样式有明显区别。** 用不同的颜色、边框或背景，避免把推理内容误认为最终回答。
- **为展开和折叠添加过渡。** 平滑的过渡能让界面变化更好理解。
- **注意无障碍。** 在切换按钮上使用适当的 ARIA 属性，例如 `aria-expanded` 和 `aria-controls`。
- **折叠时提供简短预览。** 让用户判断是否需要展开。

***

如需实时查询，可通过 MCP [连接这份文档](https://docs.langchain.com/use-these-docs.md)与所用的智能体。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/reasoning-tokens.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
