---
title: "Declarative generative UI"
titleZh: "声明式生成界面"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/declarative-generative-ui"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 声明式生成界面

> 用 json-render 或 A2UI，让智能体从已注册的组件目录中组合界面。

## 概览（Overview） {#overview}

Declarative generative UI 处于[生成式界面的三种方式](/oss/javascript/langchain/frontend/generative-ui-overview)之间。智能体输出结构化的界面规范，前端从预先注册的组件目录中组合界面。智能体返回的不只是在聊天气泡中显示的文字，而是对表单、卡片、仪表盘等实际界面的描述。你定义允许使用的组件，智能体将它们组合为有效的界面树。

组件目录构成安全约束：智能体可以组合与排列，但不能使用目录以外的组件。这既保留一定自由度，又能限定结果范围，适合不追求像素级控制、但需要实用界面的低频交互、内部工具和仪表盘。

本页使用 [json-render](https://json-render.dev)。这个框架能定义组件目录、让模型生成界面规范，并在 React、Vue、Svelte 和 Angular 中渲染。关于通过 CopilotKit 集成的 Google 规范，参阅下文 [A2UI](#a2ui-an-alternative-declarative-spec)。

## 何时使用（When to use） {#when-to-use-this-approach}

需要让智能体组合出未完全预料的布局，又希望它只能使用你批准的组件时，可选择声明式，尤其适合低频交互、内部工具和仪表盘。如果界面流量大、对品牌至关重要、布局必须精确，就用[受控式](/oss/javascript/langchain/frontend/controlled-generative-ui)；若希望展示在你的应用之外创建的界面，则用[开放式](/oss/javascript/langchain/frontend/open-ended-generative-ui)。

## 工作流程（How it works） {#how-it-works}

1. **定义组件目录（Catalog）：** 声明模型可以用哪些组件，以及它们的属性类型。
2. **用自然语言描述需求：** 告诉模型你想要的界面。
3. **生成规范（Spec）：** 模型输出描述组件树的 JSON 文档。
4. **安全渲染：** json-render 的 `Renderer` 使用已注册的组件渲染规范。

目录起到防护作用：模型只能使用你定义过的组件，属性也要匹配 Schema（模式）。渲染范围因此是可控的。

## 定义组件目录（Define a component catalog） {#define-a-component-catalog}

目录描述模型可以使用的每个组件。每个组件的属性用 Zod Schema 定义，模型通过组件说明了解其适用场景。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { z } from "zod";

const catalog = defineCatalog(schema, {
  components: {
    Card: {
      description: "A card container with optional title and padding",
      props: z.object({
        title: z.string().optional(),
        padding: z.enum(["sm", "md", "lg"]).optional(),
      }),
    },
    Stack: {
      description: "Layout children vertically or horizontally with consistent spacing",
      props: z.object({
        direction: z.enum(["vertical", "horizontal"]).optional(),
        gap: z.enum(["sm", "md", "lg"]).optional(),
      }),
    },
    TextInput: {
      description: "A text input field with optional label and placeholder",
      props: z.object({
        label: z.string().optional(),
        placeholder: z.string().optional(),
        type: z.enum(["text", "email", "password", "number", "textarea"]).optional(),
      }),
    },
    Button: {
      description: "A clickable button with label and style variants",
      props: z.object({
        label: z.string(),
        variant: z.enum(["primary", "secondary", "ghost", "link"]).optional(),
        fullWidth: z.boolean().optional(),
      }),
    },
  },
  actions: {},
});
```

> [!TIP]
> 只把当前用例所需的组件放进目录。小而明确的目录通常比什么都收录的目录更容易得到合适的结果。

## 创建组件注册表（Build a component registry） {#build-a-component-registry}

注册表把目录中的各个组件与实际渲染实现关联起来。使用 `defineRegistry` 在目录属性和组件函数之间建立类型安全的绑定：

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { defineRegistry, Renderer, JSONUIProvider } from "@json-render/react";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <div className="card">
        {props.title && <h2>{props.title}</h2>}
        {children}
      </div>
    ),
    Stack: ({ props, children }) => (
      <div className={`stack stack-${props.direction ?? "vertical"} gap-${props.gap ?? "md"}`}>
        {children}
      </div>
    ),
    TextInput: ({ props }) => (
      <div>
        {props.label && <label>{props.label}</label>}
        <input type={props.type ?? "text"} placeholder={props.placeholder} />
      </div>
    ),
    Button: ({ props }) => (
      <button className={props.variant ?? "primary"}>
        {props.label}
      </button>
    ),
  },
});
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { h } from "vue";
import { defineRegistry, Renderer, JSONUIProvider } from "@json-render/vue";

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) =>
      h("div", { class: "card" }, [
        props.title ? h("h2", null, props.title) : null,
        children,
      ]),
    Stack: ({ props, children }) =>
      h("div", { class: `stack stack-${props.direction ?? "vertical"} gap-${props.gap ?? "md"}` }, children),
    TextInput: ({ props }) =>
      h("div", null, [
        props.label ? h("label", null, props.label) : null,
        h("input", { type: props.type ?? "text", placeholder: props.placeholder }),
      ]),
    Button: ({ props }) =>
      h("button", { class: props.variant ?? "primary" }, props.label),
  },
});
</script>
```

## 连接智能体（Connect to the agent） {#connect-to-the-agent}

智能体通过结构化输出返回 json-render 规范。用智能体的 Assistant ID 配置 `useStream`，再从 AI 消息的 `tool_calls` 中提取规范。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import { AIMessage } from "langchain";

function GenerativeUI() {
  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "generative_ui",
  });

  const aiMessage = stream.messages.find(AIMessage.isInstance);
  const rawSpec = aiMessage?.tool_calls?.[0]?.args;

  // ... filter and render (see streaming section below)
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import { AIMessage } from "langchain";
import { computed } from "vue";

const stream = useStream<typeof myAgent>({
  apiUrl: "http://localhost:2024",
  assistantId: "generative_ui",
});

const aiMessage = computed(() => stream.messages.value.find(AIMessage.isInstance));
const rawSpec = computed(() => aiMessage.value?.tool_calls?.[0]?.args);
</script>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";
  import { AIMessage } from "langchain";

  const stream = useStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "generative_ui",
  });

  const aiMessage = $derived(stream.messages.find((m) => AIMessage.isInstance(m)));
  const rawSpec = $derived(aiMessage?.tool_calls?.[0]?.args);
</script>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";
import { AIMessage } from "langchain";

@Component({
  selector: "app-generative-ui",
  template: `...`,
})
export class GenerativeUIComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: "http://localhost:2024",
    assistantId: "generative_ui",
  });

  get rawSpec() {
    const ai = this.stream.messages().find(AIMessage.isInstance);
    return ai?.tool_calls?.[0]?.args;
  }
}
```

## 流式接收、逐步渲染（Stream and render progressively） {#stream-and-render-progressively}

流式传输时，规范会分批生成。元素逐个到达，起初可能没有 `type` 或 `props`。先过滤不完整的元素，再向 `Renderer` 传入 `loading={true}`，让它跳过尚未到达的子元素。界面会逐个组件显示。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
/*
 * Filter the streamed spec to only include elements with valid type/props,
 * enabling progressive rendering as the AI response builds up. Passing
 * loading={true} to the Renderer tells it to skip missing children silently.
 */
const spec = (() => {
  if (!rawSpec?.root || !rawSpec?.elements) return null;
  const rootEl = rawSpec.elements[rawSpec.root];
  if (!rootEl?.type || rootEl?.props == null) return null;

  const safeElements = {};
  for (const [key, el] of Object.entries(rawSpec.elements)) {
    if (el?.type && el?.props != null) {
      safeElements[key] = el;
    }
  }
  return { root: rawSpec.root, elements: safeElements };
})();

return (
  <>
    {spec && (
      <JSONUIProvider registry={registry}>
        <Renderer spec={spec} registry={registry} loading={stream.isLoading} />
      </JSONUIProvider>
    )}
  </>
);
```

> [!NOTE]
> `JSONUIProvider` 用来设置 json-render 内部的上下文提供器，涵盖状态、可见性、校验和操作。`Renderer` 必须放在它里面。

## 规范格式（The spec format） {#the-spec-format}

智能体生成扁平的 JSON 规范。`root` 指向根元素，`elements` 映射表包含所有组件。

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "root": "login-card",
  "elements": {
    "login-card": {
      "type": "Card",
      "props": { "title": "Login" },
      "children": ["login-stack"]
    },
    "login-stack": {
      "type": "Stack",
      "props": { "direction": "vertical", "gap": "md" },
      "children": ["email-input", "password-input", "submit-btn"]
    },
    "email-input": {
      "type": "TextInput",
      "props": { "label": "Email", "placeholder": "Enter your email", "type": "email" },
      "children": []
    },
    "password-input": {
      "type": "TextInput",
      "props": { "label": "Password", "placeholder": "Enter your password", "type": "password" },
      "children": []
    },
    "submit-btn": {
      "type": "Button",
      "props": { "label": "Sign In", "variant": "primary", "fullWidth": true },
      "children": []
    }
  }
}
```

每个元素通过 ID 引用子元素；`TextInput`、`Button` 等叶子元素的 `children` 数组为空。

## A2UI：另一种声明式规范 {#a2ui-an-alternative-declarative-spec}

json-render 和 A2UI 都能以声明式描述界面。A2UI 由 Google 提出，优先支持流式生成，通过 CopilotKit 集成。和 json-render 一样，它从你注册的组件中组合界面，因此不会超出你定义的范围。A2UI 有两种模式：

- **动态 Schema（Dynamic schema）：** 另一个模型根据对话生成完整界面，包括结构、数据和布局，灵活性最高。
- **固定 Schema（Fixed schema）：** 组件树在前端定义，智能体只逐步传入数据，渲染最快、最可预测。

参阅 CopilotKit 的 [A2UI](https://docs.copilotkit.ai/generative-ui/a2ui)、[动态 Schema](https://docs.copilotkit.ai/generative-ui/a2ui/dynamic-schema)和[固定 Schema](https://docs.copilotkit.ai/generative-ui/a2ui/fixed-schema)文档。若要连接 LangGraph 部署，参阅 [CopilotKit](/oss/javascript/langchain/frontend/integrations/copilotkit)。

## 最佳实践（Best practices） {#best-practices}

- **把组件说明写清楚：** 模型依靠这些说明判断何时使用组件。说明越具体，生成的界面越贴合用途。
- **渲染前校验：** 流式数据可能还不完整，送给 Renderer 前要检查 `type` 有效、`props` 非空。
- **按流式场景设计：** 传输期间设置 `loading={true}`，让 Renderer 从容处理尚未收到的子元素。用户会看到界面实时出现，不用等整条响应结束。
- **用设计 Token（Design tokens）控制样式：** 可以用 CSS 自定义属性让组件随浅色、深色主题自动调整。
- **使用 JSONUIProvider 包裹：** 把 `Renderer` 放在 `JSONUIProvider` 内，以访问 json-render 的状态、可见性和操作上下文。

## 延伸阅读（See also） {#see-also}

- [生成式界面概览](/oss/javascript/langchain/frontend/generative-ui-overview)
- [受控式生成界面](/oss/javascript/langchain/frontend/controlled-generative-ui)
- [开放式生成界面](/oss/javascript/langchain/frontend/open-ended-generative-ui)

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/declarative-generative-ui.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
