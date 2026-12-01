---
title: "Reasoning tokens"
titleZh: "推理词元"
descriptionZh: "提取模型返回的推理内容块，并用可折叠组件独立展示。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/reasoning-tokens
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 推理词元

> 在可折叠区块中展示模型的思考和推理过程

OpenAI GPT-5、启用了扩展思考的 Anthropic Claude 等高级模型可以输出推理词元，呈现模型报告的思考过程。这些模型生成的结构化内容块会把推理与最终答案分开，因此你可以在界面中展示模型如何得出回答。

## 什么是推理词元？ {#what-are-reasoning-tokens}

具备推理能力的模型处理提示词时，会生成两类不同的内容：

1. **推理块**：模型输出的思维链、问题拆解和分步分析
2. **文本块**：呈现给用户的最终回答

这些内容以带类型的内容块放在 `AIMessage` 中，可通过其 `contentBlocks` 属性访问：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// Reasoning block
{ type: "reasoning", reasoning: "Let me think about this step by step..." }

// Text block
{ type: "text", text: "The answer is 42." }
```

> [!NOTE]
>
> 并非所有模型都会输出推理词元。此模式只适用于支持扩展思考或思维链输出的模型。标准聊天模型只返回文本块。

## 使用场景 {#use-cases}

* **提高透明度**：展示模型的推理过程，让用户能更好地判断答案是否可信
* **调试**：查看模型输出的思考过程，定位出错环节
* **教学工具**：借助 AI 解题过程，帮助学生学习解决问题的方法
* **决策支持**：让领域专家核查建议背后的推理
* **质量保证**：在受监管行业中审查推理链是否符合要求

## 提取推理和文本内容块 {#extracting-reasoning-and-text-blocks}

`AIMessage` 的 `contentBlocks` 数组按生成顺序包含所有内容块。根据 `type` 筛选即可分离推理与文本：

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

一条消息可能包含多个推理块，例如模型暂停推理、输出部分文本后又继续推理。把这些推理块拼接起来，就能得到该消息的完整推理内容。

## 从 `useStream` 访问消息 {#accessing-messages-from-usestream}

把 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接到支持推理的智能体，然后在聊天界面中遍历 `stream.messages`。用 `HumanMessage.isInstance` 和 `AIMessage.isInstance` 区分消息类型，再把每条助手消息传给读取 `contentBlocks`、分离推理和文本的组件。`stream.isLoading` 为 true 时，将最后一条消息标记为 `isStreaming`，使其推理块随词元到达而更新。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
> import { AIMessage, HumanMessage } from "langchain";
>
> function Chat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "reasoning",
>   });
>
>   return (
>     <div className="messages">
>       {stream.messages.map((msg, i) => {
>         if (HumanMessage.isInstance(msg)) {
>           return <HumanBubble key={i} text={msg.text} />;
>         }
>         if (AIMessage.isInstance(msg)) {
>           return (
>             <AIResponse
>               key={i}
>               message={msg}
>               isStreaming={stream.isLoading && i === stream.messages.length - 1}
>             />
>           );
>         }
>         return null;
>       })}
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
> import { AIMessage, HumanMessage } from "langchain";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: "http://localhost:2024",
>   assistantId: "reasoning",
> });
> </script>
>
> <template>
>   <div class="messages">
>     <template v-for="(msg, i) in stream.messages.value" :key="i">
>       <HumanBubble v-if="HumanMessage.isInstance(msg)" :text="msg.text" />
>       <AIResponse
>         v-else-if="AIMessage.isInstance(msg)"
>         :message="msg"
>         :isStreaming="stream.isLoading.value && i === stream.messages.value.length - 1"
>       />
>     </template>
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>   import { AIMessage, HumanMessage } from "langchain";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "reasoning",
>   });
> </script>
>
> <div class="messages">
>   {#each stream.messages as msg, i}
>     {#if HumanMessage.isInstance(msg)}
>       <HumanBubble text={msg.text} />
>     {:else if AIMessage.isInstance(msg)}
>       <AIResponse
>         message={msg}
>         isStreaming={stream.isLoading && i === stream.messages.length - 1}
>       />
>     {/if}
>   {/each}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { injectStream } from "@langchain/angular";
> import { AIMessage, HumanMessage } from "langchain";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     <div class="messages">
>       @for (msg of stream.messages(); track $index) {
>         @if (isHuman(msg)) {
>           <human-bubble [text]="msg.text" />
>         } @else if (isAI(msg)) {
>           <ai-response
>             [message]="msg"
>             [isStreaming]="stream.isLoading() && $index === stream.messages().length - 1"
>           />
>         }
>       }
>     </div>
>   `,
> })
> export class ChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "reasoning",
>   });
>
>   isHuman = HumanMessage.isInstance;
>   isAI = AIMessage.isInstance;
> }
> ```

## 构建 ThinkingBubble 组件 {#building-a-thinkingbubble-component}

`ThinkingBubble` 用视觉上独立的可折叠容器展示推理词元。用户可以展开查看完整推理内容，也可以折叠以专注于最终答案。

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

## 渲染完整的 AI 响应 {#rendering-the-complete-ai-response}

把 `ThinkingBubble` 和普通文本气泡组合成一个 `AIResponse` 组件：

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

## 处理边界情况 {#handling-edge-cases}

### 不含推理的消息 {#messages-without-reasoning}

并非每条 AI 消息都包含推理块。当 `contentBlocks` 只有文本块时，只渲染普通消息气泡，不渲染 `ThinkingBubble`。

### 空推理块 {#empty-reasoning-blocks}

有些模型会生成空推理块作为占位符。请将它们过滤掉：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const meaningfulReasoning = message.contentBlocks
  .filter((b) => b.type === "reasoning" && b.reasoning.trim().length > 0);
```

### 推理与文本多次交替 {#multiple-reasoning-text-cycles}

一条消息可能交替包含推理块和文本块。如果需要保持交错顺序，按顺序遍历 `contentBlocks`，不要按类型分组：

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

* **默认折叠**：仅在用户主动查看时展开推理内容
* **显示字符数**：让用户快速了解响应中包含多少推理内容
* **在视觉上区分**：用不同的颜色、边框或背景，避免用户把推理内容误认为最终答案
* **添加过渡动画**：平滑的展开和折叠动画让界面切换更自然
* **考虑可访问性**：为切换按钮设置适当的 ARIA 属性（`aria-expanded`、`aria-controls`）
* **预览时截断**：折叠时展示一小段推理摘要，帮助用户决定是否展开

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/reasoning-tokens.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
