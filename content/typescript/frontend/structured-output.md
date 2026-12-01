---
title: "Structured output"
titleZh: "结构化输出"
descriptionZh: "解析有类型的智能体响应，并将字段映射为卡片、表格、图表等用户界面。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/structured-output
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 结构化输出

> 用自定义 UI 组件渲染智能体的结构化响应，而不是显示纯文本

结构化输出让智能体返回有类型、可机读的数据，而非纯文本。界面不再只能渲染一个字符串，而是可以把结构化对象映射为卡片、表格、图表、分步说明或特定领域的渲染组件。

## 什么是结构化输出？ {#what-is-structured-output}

智能体通过工具调用返回符合预定义模式的结构化对象，而不是返回自由格式文本。这能带来：

* **类型安全的数据**：将响应解析为已知的 TypeScript 类型
* **精确控制渲染**：为每个字段选择合适的界面呈现方式
* **一致的格式**：无论使用哪个底层模型，每次响应都遵循相同结构

为此，智能体会调用一个“结构化输出”工具，把响应数据放进工具参数。该工具本身不执行任何逻辑，只负责传递有类型的数据。

## 使用场景 {#use-cases}

* **产品比较**：功能对照表、优缺点列表和评分
* **数据分析**：包含指标、明细和亮点的摘要
* **分步指南**：带有说明和代码片段的有序操作步骤
* **食谱**：配料、步骤、用时和营养信息
* **数学与科学**：用 LaTeX 渲染公式和分步推导
* **旅行规划**：包含日期、地点和预估费用的行程

## 定义模式 {#define-a-schema}

为智能体返回的结构化数据定义一个 TypeScript 类型。模式的结构决定如何渲染界面。

下面是嵌入式演示使用的数学题解答模式：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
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

你可以自由设计模式；无论模式结构如何，这一做法都一样。

## 从消息中提取结构化输出 {#extract-structured-output-from-messages}

结构化输出位于最后一条 `AIMessage` 的 `tool_calls` 数组中。找到这条 AI 消息，再读取第一次工具调用的参数，即可提取输出：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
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
> 智能体可能要等流式传输结束后才会填满结构化输出工具调用的 `args`。流式传输期间，`args` 可能只包含部分数据，也可能尚未定义。渲染前务必检查所需数据是否完整。

## 设置 `useStream` {#set-up-usestream}

将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接入支持结构化输出的智能体，然后读取 `stream.messages`，从最新一条 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 的工具调用中提取有类型的载荷。`args` 完整后渲染自定义界面；`stream.isLoading` 为 true 时显示加载状态，因为工具参数可能会逐步传入。用 `stream.submit()` 发送下一条提示词。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
> import { AIMessage } from "langchain";
>
> function MathSolutionChat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "structured_output_latex",
>   });
>
>   const solution = extractStructuredOutput<MathSolution>(stream.messages);
>
>   return (
>     <div>
>       {!solution && !stream.isLoading && (
>         <PromptInput onSubmit={(text) =>
>           stream.submit({ messages: [{ type: "human", content: text }] })
>         } />
>       )}
>       {stream.isLoading && <LoadingIndicator />}
>       {solution && <SolutionCard solution={solution} />}
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
> import { AIMessage } from "langchain";
> import { computed } from "vue";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: "http://localhost:2024",
>   assistantId: "structured_output_latex",
> });
>
> const solution = computed(() =>
>   extractStructuredOutput<MathSolution>(stream.messages.value)
> );
>
> function handleSubmit(text: string) {
>   stream.submit({ messages: [{ type: "human", content: text }] });
> }
> </script>
>
> <template>
>   <div>
>     <PromptInput v-if="!solution && !stream.isLoading" @submit="handleSubmit" />
>     <LoadingIndicator v-if="stream.isLoading" />
>     <SolutionCard v-if="solution" :solution="solution" />
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>   import { AIMessage } from "langchain";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "structured_output_latex",
>   });
>
>   const solution = $derived(extractStructuredOutput<MathSolution>(stream.messages));
>
>   function handleSubmit(text: string) {
>     stream.submit({ messages: [{ type: "human", content: text }] });
>   }
> </script>
>
> <div>
>   {#if !solution && !stream.isLoading}
>     <PromptInput on:submit={(e) => handleSubmit(e.detail)} />
>   {/if}
>   {#if stream.isLoading}
>     <LoadingIndicator />
>   {/if}
>   {#if solution}
>     <SolutionCard {solution} />
>   {/if}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component, computed } from "@angular/core";
> import { injectStream } from "@langchain/angular";
>
> @Component({
>   selector: "app-math-solution-chat",
>   template: `
>     @if (!solution() && !stream.isLoading()) {
>       <prompt-input (onSubmit)="handleSubmit($event)" />
>     }
>     @if (stream.isLoading()) {
>       <loading-indicator />
>     }
>     @if (solution()) {
>       <solution-card [solution]="solution()" />
>     }
>   `,
> })
> export class MathSolutionChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: "http://localhost:2024",
>     assistantId: "structured_output_latex",
>   });
>
>   solution = computed(() =>
>     extractStructuredOutput<MathSolution>(this.stream.messages())
>   );
>
>   handleSubmit(text: string) {
>     this.stream.submit({
>       messages: [{ type: "human", content: text }],
>     });
>   }
> }
> ```

## 渲染结构化数据 {#render-the-structured-data}

拿到有类型的对象后，构建一个组件，把每个字段映射到合适的 UI 元素。这就是本模式的核心：用结构化数据构建符合具体用途的界面。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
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

在流式传输期间，工具调用参数可能是尚未补齐的 JSON。提取数据时要处理这种情况：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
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

使用 `requiredFields` 参数，等关键字段齐全再渲染：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const solution = extractStructuredOutput<MathSolution>(stream.messages, [
  "problem",
  "steps",
  "finalAnswer",
]);
```

## 在流式传输过程中逐步渲染 {#render-progressively-during-streaming}

随着各字段到达就逐步渲染，而不必等待结构化输出全部完成。这样，智能体还在生成时，用户就能立即获得反馈：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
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
> 如果模式有自然的自上而下顺序，逐步渲染的效果很好。例如，先展示题目，再展示推导步骤，最后展示答案。智能体通常会按模式中的字段顺序输出，界面也会随之逐步填充。

## 最佳实践 {#best-practices}

* **渲染前验证**：流式传输可能只送达部分数据，因此渲染前务必检查必填字段
* **使用通用提取函数**：将类型和必填字段作为提取逻辑的参数，以便适配不同模式
* **逐步渲染**：字段一到就展示，不必等待完整对象，让用户尽早获得反馈
* **提供回退表示**：若字段支持 LaTeX、Markdown 或图表等富格式渲染，请在模式中同时提供对应的纯文本表示以供回退
* **尽量让模式保持扁平**：深层嵌套模式更难逐步渲染，也更容易在流式数据不完整时出错
* **让界面匹配数据**：按字段类型选择最合适的呈现方式，例如数组用表格、嵌套对象用卡片、状态字段用徽章

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/structured-output.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
