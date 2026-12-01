---
title: Structured output
titleZh: 结构化输出
descriptionZh: 将有类型的智能体输出映射到卡片、表格和其他自定义界面组件。
status: translated
source: https://docs.langchain.com/oss/python/langchain/frontend/structured-output
---

# 结构化输出

> 用自定义界面组件呈现智能体的结构化响应，而非一段纯文本。

结构化输出让智能体返回带类型、可供程序读取的数据。拿到的是一个结构化对象，而不是单一字符串，因此可以将它映射为卡片、表格、图表、分步骤说明或领域专用组件。

## 什么是结构化输出？ {#what-is-structured-output}

智能体不返回自由文本，而是通过工具调用返回符合预定义模式的结构化对象。这样可以：

* **获得类型安全的数据**：将响应解析为已知的 TypeScript 类型。
* **精确控制渲染**：为每个字段选择各自的界面呈现方式。
* **保持格式一致**：无论底层模型是什么，每次响应都遵循相同结构。

智能体通过调用“结构化输出”工具实现这一点。响应数据放在工具参数中。该工具本身不执行逻辑，只用来返回带类型的数据。

## 使用场景 {#use-cases}

* **产品比较**：功能对比表、优缺点列表、评分。
* **数据分析**：含指标、明细和重点的摘要。
* **分步指南**：按顺序展示说明与代码片段。
* **食谱**：用料、步骤、所需时间和营养信息。
* **数学与科学**：使用 LaTeX 渲染公式，展示逐步推导。
* **旅行规划**：含日期、地点和预算估算的行程。

## 定义模式 {#define-a-schema}

为智能体返回的结构化数据定义 TypeScript 类型。模式的结构决定界面如何渲染。

下方是内嵌演示使用的数学题解答模式：

```ts
interface MathSolution {
  problem: string; // The original math problem
  steps: {
    explanation: string;
    latex: string; // Optional display math for this step
  }[]; // Step-by-step derivation
  finalAnswer: string; // Plain-text final answer
  finalAnswerLatex: string; // LaTeX representation of the final answer
}
```

可以自行定义任意数据结构。无论模式是什么样，处理方式都一样。

## 从消息提取结构化输出 {#extract-structured-output-from-messages}

结构化输出位于最后一条 `AIMessage` 的 `tool_calls` 数组中。找到这条 AI 消息，读取第一个工具调用的参数即可：

```ts
import { AIMessage } from "langchain";

function extractStructuredOutput<T>(messages: any[]): T | null {
  const aiMessage = messages.find(AIMessage.isInstance);
  const toolCall = aiMessage?.tool_calls?.[0];
  if (!toolCall) return null;

  return toolCall.args as T;
}
```

> [!NOTE]
>
> 在智能体完成流式传输前，结构化输出工具调用的 `args` 可能尚未填充。传输过程中，它可能只有部分内容，也可能未定义。渲染前请务必检查所需数据是否齐全。

## 设置 useStream {#set-up-usestream}

把 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 连接到使用结构化输出的智能体。然后读取 `stream.messages`，从最新的 [`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage) 工具调用中提取带类型的数据。在 `args` 完整后渲染自定义界面；在 `stream.isLoading` 为真时显示加载状态，因为工具参数可能逐步到达。用 `stream.submit()` 发送下一条提示词。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流状态的类型安全。参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的类型推断说明。

```tsx React
import { useStream } from "@langchain/react";
import { AIMessage } from "langchain";

function MathSolutionChat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "structured_output_latex",
  });

  const solution = extractStructuredOutput<MathSolution>(stream.messages);

  return (
    <div>
      {!solution && !stream.isLoading && (
        <PromptInput onSubmit={(text) =>
          stream.submit({ messages: [{ type: "human", content: text }] })
        } />
      )}
      {stream.isLoading && <LoadingIndicator />}
      {solution && <SolutionCard solution={solution} />}
    </div>
  );
}
```

```vue Vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { AIMessage } from "langchain";
import { computed } from "vue";

const stream = useStream<typeof myAgent>({
  apiUrl: "http://localhost:2024",
  assistantId: "structured_output_latex",
});

const solution = computed(() =>
  extractStructuredOutput<MathSolution>(stream.messages.value)
);

function handleSubmit(text: string) {
  stream.submit({ messages: [{ type: "human", content: text }] });
}
</script>

<template>
  <div>
    <PromptInput v-if="!solution && !stream.isLoading" @submit="handleSubmit" />
    <LoadingIndicator v-if="stream.isLoading" />
    <SolutionCard v-if="solution" :solution="solution" />
  </div>
</template>
```

```svelte Svelte
<script lang="ts">
  import { useStream } from "@langchain/svelte";
  import { AIMessage } from "langchain";

  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "structured_output_latex",
  });

  const solution = $derived(extractStructuredOutput<MathSolution>(stream.messages));

  function handleSubmit(text: string) {
    stream.submit({ messages: [{ type: "human", content: text }] });
  }
</script>

<div>
  {#if !solution && !stream.isLoading}
    <PromptInput on:submit={(e) => handleSubmit(e.detail)} />
  {/if}
  {#if stream.isLoading}
    <LoadingIndicator />
  {/if}
  {#if solution}
    <SolutionCard {solution} />
  {/if}
</div>
```

```ts Angular
import { Component, computed } from "@angular/core";
import { injectStream } from "@langchain/angular";

@Component({
  selector: "app-math-solution-chat",
  template: `
    @if (!solution() && !stream.isLoading()) {
      <prompt-input (onSubmit)="handleSubmit($event)" />
    }
    @if (stream.isLoading()) {
      <loading-indicator />
    }
    @if (solution()) {
      <solution-card [solution]="solution()" />
    }
  `,
})
export class MathSolutionChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "structured_output_latex",
  });

  solution = computed(() =>
    extractStructuredOutput<MathSolution>(this.stream.messages())
  );

  handleSubmit(text: string) {
    this.stream.submit({
      messages: [{ type: "human", content: text }],
    });
  }
}
```

## 渲染结构化数据 {#render-the-structured-data}

拿到带类型的对象后，构建组件，把每个字段映射为合适的界面元素。核心做法是根据数据结构设计专用的界面。

```tsx
function LatexBlock({ latex }: { latex: string }) {
  return <div className="latex-block">{latex}</div>; // Render with KaTeX or MathJax.
}

function SolutionCard({ solution }: { solution: MathSolution }) {
  return (
    <div className="solution-card">
      <h3>{solution.problem}</h3>
      <ol>
        {solution.steps.map((step, i) => (
          <li key={i}>
            <span>{step.explanation}</span>
            {step.latex && <LatexBlock latex={step.latex} />}
          </li>
        ))}
      </ol>
      <strong>{solution.finalAnswer}</strong>
      {solution.finalAnswerLatex && <LatexBlock latex={solution.finalAnswerLatex} />}
    </div>
  );
}
```

## 处理不完整的流式数据 {#handle-partial-streaming-data}

流式传输时，工具调用参数可能还不是完整的 JSON。编写提取逻辑时需要处理这种情况：

```ts
function extractStructuredOutput<T>(
  messages: any[],
  requiredFields: string[] = [],
): T | null {
  const aiMessages = messages.filter(AIMessage.isInstance);
  if (aiMessages.length === 0) return null;

  const lastAI = aiMessages[aiMessages.length - 1];
  const toolCall = lastAI.tool_calls?.[0];
  if (!toolCall?.args) return null;

  const args = toolCall.args as Record<string, unknown>;
  const hasRequired = requiredFields.every(
    (field) => args[field] !== undefined
  );

  if (requiredFields.length > 0 && !hasRequired) return null;
  return args as T;
}
```

使用 `requiredFields` 参数，等关键字段齐全后再渲染：

```ts
const solution = extractStructuredOutput<MathSolution>(stream.messages, [
  "problem",
  "steps",
  "finalAnswer",
]);
```

## 在流式传输中渐进渲染 {#render-progressively-during-streaming}

无需等到整份结构化输出完整后才渲染，可以每收到一个字段就显示它。这样，智能体仍在生成时，用户也能立即看到反馈：

```tsx
function ProgressiveSolutionCard({ messages }: { messages: any[] }) {
  const partial = extractStructuredOutput<Partial<MathSolution>>(messages);
  if (!partial) return null;

  return (
    <div className="solution-card">
      {partial.problem && <h3>{partial.problem}</h3>}

      {partial.steps && partial.steps.length > 0 && (
        <div className="solution-steps">
          <h4>Steps</h4>
          {partial.steps.map((step, i) => (
            <div key={i} className="step">
              <div className="step-number">Step {i + 1}</div>
              <p>{step.explanation}</p>
              {step.latex && <LatexBlock latex={step.latex} />}
            </div>
          ))}
        </div>
      )}

      {partial.finalAnswer && <strong>{partial.finalAnswer}</strong>}
    </div>
  );
}
```

> [!TIP]
>
> 当模式天然有从上到下的顺序时，渐进渲染尤其适合，例如先展示题目，再展示推导步骤，最后展示答案。智能体通常按模式中的字段顺序生成数据，界面便可依次填充。

## 最佳实践 {#best-practices}

* **先验证再渲染**：流式传输可能只提供部分数据，渲染前务必检查必填字段是否存在。
* **使用通用提取函数**：为提取逻辑提供类型和必填字段参数，使其适用于不同的模式。
* **渐进渲染**：收到字段就显示，无需等完整对象，让用户尽早看到反馈。
* **准备后备表示形式**：如果字段支持 LaTeX、Markdown 或图表等富渲染形式，也在模式中提供等效的纯文本作为后备。
* **尽量使用扁平模式**：嵌套过深不利于渐进渲染，收到部分数据时也更容易出错。
* **按数据类型选择界面**：例如用表格呈现数组、用卡片呈现嵌套对象、用徽章呈现状态字段。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/structured-output.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
