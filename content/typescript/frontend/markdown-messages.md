---
title: "Markdown messages"
titleZh: "Markdown 消息"
descriptionZh: "在各主流前端框架中以流式方式解析并渲染模型输出的 Markdown。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/markdown-messages
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Markdown 消息

> 以格式丰富的 Markdown 渲染大语言模型响应，并支持流式更新

大语言模型常常会输出 Markdown 文本，其中包含标题、列表、代码块、表格和行内格式。若将这些内容显示为纯文本，模型提供的结构就无法体现。本模式演示如何在各主流前端框架中，随智能体流式输出实时解析并渲染 Markdown。

## Markdown 渲染的工作原理 {#how-markdown-rendering-works}

渲染流程分为三个步骤：

1. **接收：** [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 将流式文本累积到每条 AI 消息的 `msg.text` 中，新词元到达时会触发响应式更新。
2. **解析：** Markdown 解析器将原始文本转换为 HTML（或 React 元素树）。每次更新都会重新解析，但对聊天消息长度的内容来说足够快（5 KB 的消息用时不到 5 毫秒）。
3. **渲染：** 将解析结果渲染到 DOM。React 使用虚拟 DOM 比对，Vue 和 Svelte 则分别用 `v-html` 和 `{@html}` 插入经过净化的 HTML。

## 设置 `useStream` {#setting-up-usestream}

Markdown 渲染模式使用普通聊天智能体，不需要特殊配置。
将智能体 URL 和助手 ID 传给 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
> import { AIMessage, HumanMessage } from "langchain";
>
> const AGENT_URL = "http://localhost:2024";
>
> export function Chat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "simple_agent",
>   });
>
>   return (
>     <div>
>       {stream.messages.map((msg) => {
>         if (AIMessage.isInstance(msg)) {
>           return <Markdown key={msg.id}>{msg.text}</Markdown>;
>         }
>         if (HumanMessage.isInstance(msg)) {
>           return <p key={msg.id}>{msg.text}</p>;
>         }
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
> const AGENT_URL = "http://localhost:2024";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: AGENT_URL,
>   assistantId: "simple_agent",
> });
> </script>
>
> <template>
>   <div>
>     <template v-for="msg in stream.messages.value" :key="msg.id">
>       <Markdown v-if="AIMessage.isInstance(msg)">{{ msg.text }}</Markdown>
>       <p v-else-if="HumanMessage.isInstance(msg)">{{ msg.text }}</p>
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
>   const AGENT_URL = "http://localhost:2024";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "simple_agent",
>   });
> </script>
>
> <div>
>   {#each stream.messages as msg (msg.id)}
>     {#if AIMessage.isInstance(msg)}
>       <Markdown content={msg.text} />
>     {:else if HumanMessage.isInstance(msg)}
>       <p>{msg.text}</p>
>     {/if}
>   {/each}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { injectStream } from "@langchain/angular";
>
> const AGENT_URL = "http://localhost:2024";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     @for (msg of stream.messages(); track msg.id) {
>       <app-markdown [content]="msg.text" />
>     }
>   `,
> })
> export class ChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "simple_agent",
>   });
> }
> ```

## 选择 Markdown 库 {#choosing-a-markdown-library}

各框架适用的 Markdown 渲染方案如下：

| 框架 | 库 | 输出 | 特点 |
| - | - | - | - |
| React | `react-markdown` + `remark-gfm` | React 元素 | 基于组件，使用虚拟 DOM 比对，无需 `dangerouslySetInnerHTML` |
| Vue | `marked` + `dompurify` | 通过 `v-html` 插入经过净化的 HTML | 轻量、速度快，内置 GFM 支持 |
| Svelte | `marked` + `dompurify` | 通过 `{@html}` 插入经过净化的 HTML | 同 Vue，API 一致 |
| Angular | `marked` + `dompurify` | 通过 `[innerHTML]` 插入经过净化的 HTML | 同 Vue 和 Svelte |

> [!TIP]
>
> React 的 `react-markdown` 会直接把 Markdown 转换为 React 元素，不使用 `dangerouslySetInnerHTML`，因此无需净化 HTML。使用 Vue、Svelte 和 Angular 时，务必在渲染前用 `dompurify` 净化解析得到的 HTML。

## 构建 Markdown 组件 {#building-the-markdown-component}

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import ReactMarkdown from "react-markdown";
> import remarkGfm from "remark-gfm";
>
> export function Markdown({ children }: { children: string }) {
>   return (
>     <div className="markdown-content">
>       <ReactMarkdown remarkPlugins={[remarkGfm]}>
>         {children}
>       </ReactMarkdown>
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { computed, useSlots } from "vue";
> import { marked } from "marked";
> import DOMPurify from "dompurify";
>
> marked.setOptions({ gfm: true, breaks: true });
>
> const slots = useSlots();
>
> const html = computed(() => {
>   const slot = slots.default?.();
>   const text = slot
>     ?.map((vnode) =>
>       typeof vnode.children === "string" ? vnode.children : ""
>     )
>     .join("") ?? "";
>   if (!text) return "";
>   return DOMPurify.sanitize(marked.parse(text) as string);
> });
> </script>
>
> <template>
>   <div class="markdown-content" v-html="html" />
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { marked } from "marked";
>   import DOMPurify from "dompurify";
>
>   let { content }: { content: string } = $props();
>
>   marked.setOptions({ gfm: true, breaks: true });
>
>   let html = $derived.by(() => {
>     if (!content) return "";
>     return DOMPurify.sanitize(marked.parse(content) as string);
>   });
> </script>
>
> <div class="markdown-content">
>   {@html html}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component, Input, computed, signal } from "@angular/core";
> import { marked } from "marked";
> import DOMPurify from "dompurify";
>
> marked.setOptions({ gfm: true, breaks: true });
>
> @Component({
>   selector: "app-markdown",
>   template: `<div class="markdown-content" [innerHTML]="html()"></div>`,
> })
> export class MarkdownComponent {
>   @Input() set content(value: string) {
>     this._content.set(value);
>   }
>
>   private _content = signal("");
>
>   html = computed(() => {
>     const text = this._content();
>     if (!text) return "";
>     return DOMPurify.sanitize(marked.parse(text) as string);
>   });
> }
> ```

## 净化 HTML 输出 {#sanitizing-html-output}

将解析后的 Markdown 作为原始 HTML 渲染时（使用 `v-html`、`{@html}` 或 `[innerHTML]`），必须净化输出，以防止跨站脚本攻击（XSS）。大语言模型的响应可能包含任意文本，包括会被 Markdown 解析器转换为可执行 HTML 的标记。

使用 `dompurify` 去掉危险元素：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import DOMPurify from "dompurify";

const safeHtml = DOMPurify.sanitize(rawHtml);
```

DOMPurify 会移除 `<script>` 标签、`onclick` 属性、`javascript:` URL 等 XSS 攻击载体，同时保留标题、列表、代码块、表格和链接等安全的 Markdown 输出。

> [!NOTE]
>
> React 的 `react-markdown` 不需要 `dompurify`，因为它直接生成 React 元素，不会注入原始 HTML。

## 流式渲染注意事项 {#streaming-considerations}

每个词元到达时，`useStream` 会响应式地更新 `msg.text`。Markdown 组件每次更新都会重新解析。对于常见长度的聊天消息，这样做效率足够高：

* `marked` 的解析速度约为 1 MB/s，处理 5 KB 的消息不到 5 毫秒
* 对于聊天消息长度的内容，`react-markdown` 与 remark 组成的处理流程也同样快
* 浏览器布局引擎可以高效地更新 DOM

对于很长的响应（超过 50 KB），可考虑以下优化：

* **限制渲染频率：** 用 `requestAnimationFrame` 批量更新，将频率控制在 60 帧/秒，而不是每收到一个词元就重新渲染
* **增量解析：** 只解析新增内容，并将结果追加到已渲染内容的缓冲区（较复杂，聊天界面通常用不到）

> [!NOTE]
>
> 对多数聊天应用来说，每个词元到达时重新解析整条消息就够了。只有在很长的消息导致滚动卡顿或掉帧时，再着手优化。

## 最佳实践 {#best-practices}

* **务必净化：** 使用 `v-html`、`{@html}` 或 `[innerHTML]` 时，始终用 `dompurify` 处理解析输出。不要信任 Markdown 解析器从大语言模型输出中生成的原始 HTML。
* **启用 GFM：** GitHub Flavored Markdown 增加了表格、删除线、任务列表和自动链接，大语言模型经常用到这些格式。
* **处理空内容：** 解析前检查字符串是否为空，避免渲染空容器。
* **使用 `breaks: true`：** 开启换行转换，将模型输出中的单个换行渲染为 `<br>`，而不是忽略。大语言模型常用单个换行来分隔内容。
* **针对聊天场景设置样式：** 聊天气泡适合较紧凑的边距和尺寸，不宜套用通栏文章布局。
* **用复杂内容测试：** 测试标题、多层列表、含长行的代码块、宽表格和引用块，排查溢出或布局问题。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/markdown-messages.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
