---
title: "Generative UI overview"
titleZh: "生成式界面概览"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/generative-ui-overview"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 生成式界面概览

> 了解生成式界面的三种方式：受控式、声明式和开放式。

**Generative UI（生成式界面）** 指智能体用文字以外的界面呈现结果。它不只在聊天气泡里逐字输出一段话，还能呈现表单、卡片、仪表盘和交互控件。界面可以像常规应用那样表达结果，同时由智能体决定何时展示什么。

生成式界面不是一种固定技术。区分不同方案的关键是：**界面由谁定义？** 一端由开发者编写每个组件，智能体只负责选择；另一端的界面完全在你的应用之外创建。越往后，界面表达越灵活，但也越难预测。

## 生成式界面的三种方式 {#the-generative-ui-spectrum}

从开发者控制每个像素，到智能体自主决定界面，可以分为三种主要方式：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{
  init: {
    "fontFamily": "monospace",
    "flowchart": {
      "curve": "curve"
    }
  }
}%%
graph LR
  C["Controlled<br/>you author components"]
  D["Declarative<br/>agent emits a UI spec"]
  O["Open-ended<br/>UI created externally"]

  C ~~~ D ~~~ O

  classDef light fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710;
  classDef mid fill:#CDE9FF,stroke:#006DDD,stroke-width:2px,color:#030710;
  classDef deep fill:#B8DFFF,stroke:#006DDD,stroke-width:2px,color:#030710;
  class C light;
  class D mid;
  class O deep;
```

从左至右，开发者控制逐渐减少，智能体自主性逐渐增加。界面越开放，可预测性越低，为单项能力编写组件的成本也越低。可访问性和视觉一致性在左侧最容易保障，在右侧最难保障。

### 受控式（Controlled） {#controlled}

开发者编写组件，智能体选择渲染哪个组件，以及传入什么数据。可预测性最高，品牌和可访问性控制最严格。代价是：每提供一项能力，就可能需要事先编写一个组件。

这是生成式界面最常用的方式，适合机票、预订确认等访问量大、对品牌一致性和版式有严格要求的场景。组件库就是边界：智能体只能渲染你已交付的组件。常见技术包括把组件作为工具、渲染工具调用、渲染状态和展示推理。

参阅[受控式生成界面](/oss/javascript/langchain/frontend/controlled-generative-ui)。

### 声明式（Declarative） {#declarative}

智能体输出结构化规范，前端从事先登记的组件目录中组合界面。目录既是约束也是边界：智能体能自由排列、组合目录里的组件，但不能使用未经批准的组件。

这种方式适合大量低频或次要交互：内部工具、仪表盘等更需要实用的表现形式，不一定需要精确控制每个像素。[声明式生成界面](/oss/javascript/langchain/frontend/declarative-generative-ui)介绍 [json-render](https://json-render.dev)；通过 CopilotKit 集成的 Google A2UI 也采用类似思路，并提供动态和固定 Schema（模式）两种方式。

### 开放式（Open-ended） {#open-ended}

智能体决定如何使用整块显示区域。界面在你的应用之外创建，例如由 MCP Server 提供，再在沙箱中渲染。它的表达空间最大，可以在不另写前端代码的情况下增加界面能力。

这种方式适合一次性可视化或定制回答：在这些场景里，结果有新意且足够实用，可能比每次都完全可预测更重要。它也是最具实验性、最不确定的方式，最难保证可访问性、一致性和安全，因此必须隔离这些界面。沙箱与提示词共同构成边界。

参阅[开放式生成界面](/oss/javascript/langchain/frontend/open-ended-generative-ui)。

## 怎样选择 {#choosing-an-approach}

先判断需要对界面施加多强的约束：

| 需求 | 选择 |
| - | - |
| 对一组已知输出保证品牌、布局和可访问性 | [受控式](/oss/javascript/langchain/frontend/controlled-generative-ui) |
| 让智能体仅用已批准的组件组合出新布局 | [声明式](/oss/javascript/langchain/frontend/declarative-generative-ui) |
| 使用第三方制作的界面，无须自行开发 | [开放式](/oss/javascript/langchain/frontend/open-ended-generative-ui) |

常见误区是整个产品只选一种。实际应用会按用途组合：高频、品牌关键的核心界面用受控组件，次要交互用声明式组合，第三方能力用开放式嵌入。同一个会话也能在三者之间切换。

这三类方式并不限于聊天记录，还适用于手机、Slack 或邮件中的生成式界面。

## 深入阅读 {#explore-the-spectrum}

<CardGroup cols={3}>
<Card title="受控式" icon="components" href="/oss/javascript/langchain/frontend/controlled-generative-ui" arrow rich>
开发者编写组件，智能体选择组件并传入数据。
</Card>
<Card title="声明式" icon="schema" href="/oss/javascript/langchain/frontend/declarative-generative-ui" arrow rich>
智能体输出规范，前端从已注册的目录中组合界面。
</Card>
<Card title="开放式" icon="world" href="/oss/javascript/langchain/frontend/open-ended-generative-ui" arrow rich>
渲染外部创建的界面，例如在沙箱里运行 MCP Apps。
</Card>
</CardGroup>

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/generative-ui-overview.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
