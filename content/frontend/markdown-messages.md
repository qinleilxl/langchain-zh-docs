---
title: "Markdown messages"
titleZh: "Markdown 消息"
source: https://docs.langchain.com/oss/python/langchain/frontend/markdown-messages
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找其他页面。

# Markdown 消息

> 实时渲染大语言模型输出的 Markdown 格式，同时支持流式更新

大语言模型会生成带有标题、列表、代码块、表格和行内格式的 Markdown 文本。如果直接显示为纯文本，模型提供的结构就无法体现。下面介绍如何在主流前端框架中解析 Markdown，并在智能体流式输出时实时渲染。

## Markdown 渲染原理 {#how-markdown-rendering-works}

渲染分三步：

1. **接收：** [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 将流式文本累积到每条 AI 消息的 `msg.text` 中。每收到一个新词元，状态就会响应式更新。
2. **解析：** Markdown 解析器把原始文本转为 HTML 或 React 元素树。每次更新都会重新解析，但对聊天消息而言速度足够快：一条 5 KB 的消息耗时不到 5 毫秒。
3. **渲染：** 将解析结果渲染到 DOM。React 通过虚拟 DOM 比较差异；Vue 和 Svelte 则分别借助 `v-html` 和 `{@html}` 渲染经过净化的 HTML。

## 设置 `useStream` {#setting-up-usestream}

此示例使用不需要特殊配置的基础聊天智能体。用智能体的 URL 和助手 ID 配置 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream)。

> [!NOTE]
>
> 示例使用 `useStream<typeof myAgent>` 获得类型安全的流式状态。有关类型推断，请参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { AIMessage, HumanMessage } from "langchain";

const AGENT_URL = "http://localhost:2024";

export function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });

  return (
    <div>
      {stream.messages.map((msg) => {
        if (AIMessage.isInstance(msg)) {
          return <Markdown key={msg.id}>{msg.text}</Markdown>;
        }
        if (HumanMessage.isInstance(msg)) {
          return <p key={msg.id}>{msg.text}</p>;
        }
      })}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { AIMessage, HumanMessage } from "langchain";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "simple_agent",
});
</script>

<template>
  <div>
    <template v-for="msg in stream.messages.value" :key="msg.id">
      <Markdown v-if="AIMessage.isInstance(msg)">{{ msg.text }}</Markdown>
      <p v-else-if="HumanMessage.isInstance(msg)">{{ msg.text }}</p>
    </template>
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";
  import { AIMessage, HumanMessage } from "langchain";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });
</script>

<div>
  {#each stream.messages as msg (msg.id)}
    {#if AIMessage.isInstance(msg)}
      <Markdown content={msg.text} />
    {:else if HumanMessage.isInstance(msg)}
      <p>{msg.text}</p>
    {/if}
  {/each}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-chat",
  template: `
    @for (msg of stream.messages(); track msg.id) {
      <app-markdown [content]="msg.text" />
    }
  `,
})
export class ChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "simple_agent",
  });
}
```

## 选择 Markdown 库 {#choosing-a-markdown-library}

各框架都有合适的 Markdown 渲染方案：

| 框架 | 库 | 输出 | 特点 |
| - | - | - | - |
| React | `react-markdown` + `remark-gfm` | React 元素 | 组件化，采用虚拟 DOM 差异比较，无需 `dangerouslySetInnerHTML` |
| Vue | `marked` + `dompurify` | 经净化的 HTML，通过 `v-html` 渲染 | 轻量、快速，内置 GFM 支持 |
| Svelte | `marked` + `dompurify` | 经净化的 HTML，通过 `{@html}` 渲染 | 与 Vue 方案相同，API 一致 |
| Angular | `marked` + `dompurify` | 经净化的 HTML，通过 `[innerHTML]` 渲染 | 与 Vue、Svelte 方案相同 |

> [!TIP]
>
> React 的 `react-markdown` 将 Markdown 直接转为 React 元素，既不使用 `dangerouslySetInnerHTML`，也不需要净化 HTML。
> 在 Vue、Svelte 和 Angular 中，应先用 `dompurify` 净化解析得到的 HTML，再渲染。

## 构建 Markdown 组件 {#building-the-markdown-component}

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown-content">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { computed, useSlots } from "vue";
import { marked } from "marked";
import DOMPurify from "dompurify";

marked.setOptions({ gfm: true, breaks: true });

const slots = useSlots();

const html = computed(() => {
  const slot = slots.default?.();
  const text = slot
    ?.map((vnode) =>
      typeof vnode.children === "string" ? vnode.children : ""
    )
    .join("") ?? "";
  if (!text) return "";
  return DOMPurify.sanitize(marked.parse(text) as string);
});
</script>

<template>
  <div class="markdown-content" v-html="html" />
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { marked } from "marked";
  import DOMPurify from "dompurify";

  let { content }: { content: string } = $props();

  marked.setOptions({ gfm: true, breaks: true });

  let html = $derived.by(() => {
    if (!content) return "";
    return DOMPurify.sanitize(marked.parse(content) as string);
  });
</script>

<div class="markdown-content">
  {@html html}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component, Input, computed, signal } from "@angular/core";
import { marked } from "marked";
import DOMPurify from "dompurify";

marked.setOptions({ gfm: true, breaks: true });

@Component({
  selector: "app-markdown",
  template: `<div class="markdown-content" [innerHTML]="html()"></div>`,
})
export class MarkdownComponent {
  @Input() set content(value: string) {
    this._content.set(value);
  }

  private _content = signal("");

  html = computed(() => {
    const text = this._content();
    if (!text) return "";
    return DOMPurify.sanitize(marked.parse(text) as string);
  });
}
```

## 净化 HTML 输出 {#sanitizing-html-output}

通过 `v-html`、`{@html}` 或 `[innerHTML]` 渲染解析得到的原始 HTML 时，必须先净化输出，防止跨站脚本攻击（XSS）。大语言模型的回复可以包含任意文本，有些标记可能被 Markdown 解析器转为可执行的 HTML。

使用 `dompurify` 移除危险元素：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import DOMPurify from "dompurify";

const safeHtml = DOMPurify.sanitize(rawHtml);
```

DOMPurify 会移除 `<script>` 标签、`onclick` 属性、`javascript:` URL 和其他 XSS 攻击载体，同时保留标题、列表、代码块、表格和链接等安全的 Markdown 输出。

> [!NOTE]
>
> React 的 `react-markdown` 直接生成 React 元素，不注入原始 HTML，因此不需要 `dompurify`。

## 流式渲染注意事项 {#streaming-considerations}

每收到一个新词元，`useStream` 都会响应式更新 `msg.text`，Markdown 组件也会重新解析内容。对典型聊天消息而言，这种做法的性能足够好：

* `marked` 的解析速度约为 1 MB/s，处理一条 5 KB 的消息耗时不到 5 毫秒。
* 对于聊天消息，`react-markdown` 与 remark 的解析速度也相当快。
* 浏览器的布局引擎可以高效更新 DOM。

对于超过 50 KB 的长回复，可以考虑以下优化：

* **限制渲染频率：** 用 `requestAnimationFrame` 合并更新，以 60 帧/秒渲染，避免每到一个词元就重新渲染。
* **增量解析：** 只解析新增内容，并追加到已经渲染的缓冲区。这是较复杂的做法，一般聊天界面不需要。

> [!NOTE]
>
> 大多数聊天应用在每个词元到达时重新解析整条消息就够了。只有当很长的消息导致滚动卡顿或掉帧时，再考虑优化。

## 最佳实践 {#best-practices}

* **务必净化 HTML：** 使用 `v-html`、`{@html}` 或 `[innerHTML]` 时，一律通过 `dompurify` 处理解析后的输出。不要直接信任由大语言模型输出解析成的原始 HTML。
* **启用 GFM：** GitHub Flavored Markdown 支持表格、删除线、任务列表和自动链接。这些都是大语言模型经常用到的格式。
* **处理空内容：** 解析前检查空字符串，避免渲染空容器。
* **使用 `breaks: true`：** 启用换行转换，让输出中的单个换行符渲染为 `<br>`。大语言模型经常用单个换行符分隔内容。
* **适配聊天场景：** 使用适合聊天气泡的间距和尺寸，不要照搬全宽文章布局。
* **测试复杂内容：** 用标题、嵌套列表、包含长行的代码块、宽表格和引用块检查是否出现溢出或布局问题。

***

可通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs.md)接入你使用的智能体，获取实时回答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/markdown-messages.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
