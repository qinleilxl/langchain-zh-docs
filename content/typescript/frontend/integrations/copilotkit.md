---
title: "CopilotKit"
titleZh: "CopilotKit 集成"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/copilotkit"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# CopilotKit 集成

> 将 CopilotKit 与 LangGraph、Deep Agents 和 React 配合使用：配置自定义端点和 Python AG-UI 桥接层，渲染结构化生成式界面，并接入消息平台渠道（Channels）。

[CopilotKit](https://www.copilotkit.ai/) 提供完整的 React 对话运行时。如果希望智能体返回**结构化界面数据**，它很适合与 LangGraph 配合使用。前端请求 CopilotKit 的运行时 URL，再把助手消息解析为动态 React 组件。

在这种架构中，LangGraph 部署在同一个进程中提供图 API 和自定义 CopilotKit 端点。

服务器端的 [`copilotkit`](https://pypi.org/project/copilotkit/) 包提供 [`CopilotKitMiddleware`](https://docs.copilotkit.ai) 中间件，让 LangGraph 图、LangChain 智能体或 [Deep Agent（深度智能体）](https://docs.langchain.com/oss/javascript/deepagents/overview.md) 能用 [Agent UI（AG-UI，智能体界面协议）](https://docs.ag-ui.com/) 与对话界面通信，流式传递工具与消息事件，并读写共享状态中的 **CopilotKit** 字段。TypeScript 项目通常将 CopilotKit 运行时与图 API 部署在一起。Python 项目则在 LangGraph 部署中挂载 AG-UI FastAPI 桥接层，由独立的 Node.js CopilotKit 运行时对接。

这种方式适合以下需求：

- 使用现成的对话运行时，不必手动接入 `stream.messages`。
- 在图所在的部署中添加自定义服务器端点，以支持特定服务提供商的行为。
- 从范围明确的组件注册表中选择组件，渲染结构化生成式界面。

[CopilotKit for LangGraph](https://docs.copilotkit.ai/langgraph) 也介绍了如何用同一套中间件和客户端实现[生成式界面](https://docs.copilotkit.ai/langgraph/generative-ui)、[人工介入（HITL）](https://docs.copilotkit.ai/langgraph/human-in-the-loop)和[共享状态](https://docs.copilotkit.ai/langgraph/shared-state)。

> [!NOTE]
>
> CopilotKit 专用的 API、界面模式和运行时配置，请参阅 [CopilotKit 文档](https://docs.copilotkit.ai/langgraph)。若要构建深度智能体，可参阅其中的 [Deep Agents 与 CopilotKit](https://docs.copilotkit.ai/langgraph/deep-agents)教程。

## 工作原理 {#how-it-works}

CopilotKit 位于 React 应用和 LangGraph 部署之间。

前端向与图 API 一同挂载的自定义路由 `/api/copilotkit` 发送对话状态。该路由将请求转发给 LangGraph，返回助手消息及组件注册表能够渲染的结构化界面数据。

1. **照常部署图。** 可以使用 LangSmith，也可以使用 LangGraph 开发服务器。
2. **通过 HTTP 应用扩展部署。** 在图 API 旁挂载 CopilotKit 路由。
3. **用 `CopilotKit` 包裹前端。** 将它指向自定义运行时 URL。
4. **注册动态界面组件。** 渲染时，将助手响应解析为注册表中的组件。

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
  USER["User input"]
  UI["CopilotKit React app"]
  ENDPOINT["/api/copilotkit"]
  GRAPH["LangGraph deployment"]
  RENDER["Hashbrown UI kit"]

  USER --> UI
  UI --> RUNTIME
  RUNTIME --> GRAPH
  GRAPH --> RUNTIME
  RUNTIME --> UI
  UI --> RENDER
```

## 安装 {#installation}

后端端点需要：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add @copilotkit/runtime hono
```

前端应用需要：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add @copilotkit/react-core @copilotkit/react-ui @hashbrownai/core @hashbrownai/react
```

## 用自定义端点扩展 LangGraph 部署 {#extend-the-langgraph-deployment-with-a-custom-endpoint}

LangGraph 部署除了托管图，还能加载 HTTP 应用，让你在同一个部署中添加路由。

在 `langgraph.json` 中，将 `http.app` 指向自定义应用的入口：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "graphs": {
    "copilotkit_shadify": "./src/agents/copilotkit-shadify.ts:agent"
  },
  "http": {
    "app": "./src/api/app.ts:app"
  }
}
```

接下来创建 Hono 应用并注册 CopilotKit 路由：

```ts app.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Hono } from "hono";
import { registerCopilotKit } from "./copilotkit.js";

export const app = new Hono();

registerCopilotKit(app);
```

这个自定义应用是扩展点：它挂载支持 CopilotKit 的运行时，同时保留底层 LangGraph 部署。

在路由中创建 `CopilotRuntime`，用 `LangGraphAgent` 将它指向已部署的图：

```ts expandable copilotkit.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { type Hono } from "hono";

import { createCopilotEndpointSingleRoute, CopilotRuntime } from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

const defaultAgentHost = process.env.LANGGRAPH_DEPLOYMENT_URL || "http://127.0.0.1:2024";
const agentUrl = defaultAgentHost.startsWith("http")
  ? defaultAgentHost
  : `http://${defaultAgentHost}`;

class BridgedLangGraphAgent extends LangGraphAgent {
  override prepareRunAgentInput(
    input: Parameters<LangGraphAgent["prepareRunAgentInput"]>[0],
  ): ReturnType<LangGraphAgent["prepareRunAgentInput"]> {
    const prepared = super.prepareRunAgentInput(input);

    return {
      ...prepared,
      context: normalizeCopilotContext(prepared.context) as ReturnType<
        LangGraphAgent["prepareRunAgentInput"]
      >["context"],
    };
  }

  override async getAssistant(): Promise<Awaited<ReturnType<LangGraphAgent["getAssistant"]>>> {
    const assistants = await this.client.assistants.search({
      graphId: this.graphId,
      limit: 100,
    });

    const assistant = assistants.find((candidate) => candidate.graph_id === this.graphId);
    if (assistant) {
      return assistant;
    }

    return super.getAssistant();
  }
}

export function registerCopilotKit(app: Hono) {
  const runtime = new CopilotRuntime({
    agents: {
      default: new BridgedLangGraphAgent({
        deploymentUrl: agentUrl,
        graphId: "copilotkit_shadify",
      }),
    },
  });

  const copilotApp = createCopilotEndpointSingleRoute({
    runtime,
    basePath: "/api/copilotkit",
  });

  app.route("/", copilotApp);
}

function normalizeCopilotContext(context: unknown): unknown {
  if (!Array.isArray(context)) {
    return context;
  }

  const normalizedEntries = context.flatMap((item) => {
    if (!item || typeof item !== "object") {
      return [];
    }

    const entry = item as { description?: unknown; value?: unknown };
    return typeof entry.description === "string" ? [[entry.description, entry.value] as const] : [];
  });

  return Object.fromEntries(normalizedEntries);
}
```

路由适配器只是 TypeScript 配置的一部分。LangChain 智能体还需要中间件读取转发的 `output_schema`，将其转换为模型的结构化 `responseFormat`：

```ts expandable agent.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, createMiddleware, toolStrategy } from "langchain";
import { z } from "zod";

import { deepSearchTool, searchWebTool } from "../tools/index.js";

const contextSchema = z.object({
  output_schema: z.unknown().optional(),
});

const structuredOutputMiddleware = createMiddleware({
  name: "CopilotKitStructuredOutput",
  contextSchema,
  wrapModelCall: async (request, handler) => {
    const rawOutputSchema = getRuntimeOutputSchema(request.runtime);
    const schema = normalizeOutputSchema(rawOutputSchema);
    if (!schema) {
      return handler(request);
    }

    const responseFormat = toolStrategy(
      schema as unknown as Parameters<typeof toolStrategy>[0],
      {
        toolMessageContent: "Structured UI response generated.",
      },
    );

    return handler({
      ...request,
      responseFormat,
    });
  },
});

export const agent = createAgent({
  model: process.env.COPILOTKIT_MODEL ?? "google:gemini-4-hydrogen",
  contextSchema,
  middleware: [structuredOutputMiddleware],
  tools: [searchWebTool, deepSearchTool],
  systemPrompt: `You are a helpful UI assistant inspired by the CopilotKit Shadify example.

Build rich visual responses with the available UI components when they add value.
Only wrap actual UI layouts inside cards. Plain Markdown answers should stay as Markdown.
Use rows for side-by-side layouts with at most two columns.
Prefer simple, polished outputs over dense dashboards.
When using charts, make labels and values concise and easy to read.
When showing code, prefer the code_block component.
When researching topics, use the available search tools first and then present the result cleanly.`,
});

function normalizeOutputSchema(value: unknown): Record<string, unknown> | null {
  let schema = value;

  if (typeof schema === "string") {
    try {
      schema = JSON.parse(schema);
    } catch {
      return null;
    }
  }

  if (!schema || typeof schema !== "object" || Array.isArray(schema)) {
    return null;
  }

  const normalized = { ...(schema as Record<string, unknown>) };

  if (!normalized.title) {
    normalized.title = "CopilotKitStructuredOutput";
  }

  if (!normalized.description) {
    normalized.description = "Structured response schema for the CopilotKit preview.";
  }

  return normalized;
}

function getRuntimeOutputSchema(runtime: {
  context?: { output_schema?: unknown };
  configurable?: Record<string, unknown>;
}): unknown {
  if (runtime.context?.output_schema !== undefined) {
    return runtime.context.output_schema;
  }

  const configurable = runtime.configurable;
  if (!configurable || typeof configurable !== "object" || Array.isArray(configurable)) {
    return undefined;
  }

  return configurable.output_schema;
}
```

正是这个中间件让前端的 `useAgentContext({ description: "output_schema", ... })` 发挥作用。CopilotKit 运行时转发模式，智能体再把它转为模型必须遵循的结构化输出约定。

三者各司其职：

- LangGraph 负责执行图并持久保存数据。
- CopilotKit 负责面向对话界面的运行时约定。
- 自定义端点在同一个部署中将两者连接起来。

## 搭建前端应用 {#structure-the-frontend-app}

在前端，用 `CopilotKit` 包裹应用，并将它指向自定义运行时 URL：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { CopilotKit } from "@copilotkit/react-core";
import { CopilotChat, useAgentContext } from "@copilotkit/react-core/v2";
import { s } from "@hashbrownai/core";

import { useChatKit } from "@/components/chat/chat-kit";
import { chatTheme } from "@/lib/chat-theme";

export function App() {
  return (
    <CopilotKit runtimeUrl={import.meta.env.VITE_RUNTIME_URL ?? "/api/copilotkit"}>
      <Page />
    </CopilotKit>
  );
}

function Page() {
  const chatKit = useChatKit();

  useAgentContext({
    description: "output_schema",
    value: s.toJsonSchema(chatKit.schema),
  });

  return <CopilotChat {...chatTheme} />;
}
```

这里有两个要点：

- `runtimeUrl="/api/copilotkit"` 将对话请求发往自定义后端路由，而不是直接调用 LangGraph API。
- `useAgentContext(...)` 把界面模式传给智能体，让模型知道应该输出哪种结构。

## 注册动态组件 {#register-the-dynamic-components}

组件注册表放在 `useChatKit()` 中。你可以在这里限定智能体能生成的组件，例如卡片、行、列、图表、代码块和按钮。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { s } from "@hashbrownai/core";
import { exposeComponent, exposeMarkdown, useUiKit } from "@hashbrownai/react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { Row, Column } from "@/components/ui/layout";
import { SimpleChart } from "@/components/ui/simple-chart";

export function useChatKit() {
  return useUiKit({
    components: [
      exposeMarkdown(),
      exposeComponent(Card, {
        name: "card",
        description: "Card to wrap generative UI content.",
        children: "any",
      }),
      exposeComponent(Row, {
        name: "row",
        props: {
          gap: s.string("Tailwind gap size") as never,
        },
        children: "any",
      }),
      exposeComponent(Column, {
        name: "column",
        children: "any",
      }),
      exposeComponent(SimpleChart, {
        name: "chart",
        props: {
          labels: s.array("Category labels", s.string("A label")),
          values: s.array("Numeric values", s.number("A value")),
        },
        children: false,
      }),
      exposeComponent(CodeBlock, {
        name: "code_block",
        props: {
          code: s.streaming.string("The code to display"),
          language: s.string("Programming language") as never,
        },
        children: false,
      }),
      exposeComponent(Button, {
        name: "button",
        children: "text",
      }),
    ],
  });
}
```

注册表约定了智能体与界面如何交互。模型不会生成任意 JSX；它生成的结构化数据必须通过已开放组件和属性的校验。

## 将助手消息渲染为动态界面 {#render-assistant-messages-as-dynamic-ui}

收到助手响应后，自定义消息渲染器决定如何显示它。本例中：

- 按界面组件库的模式，将助手消息解析为结构化 JSON。
- 将通过校验的结构化输出渲染为实际的 React 组件。
- 用户消息仍渲染为普通对话气泡。

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { AssistantMessage } from "@ag-ui/core";
import type { RenderMessageProps } from "@copilotkit/react-ui";
import { useJsonParser } from "@hashbrownai/react";
import { memo } from "react";

import { useChatKit } from "@/components/chat/chat-kit";
import { Squircle } from "@/components/squircle";

const AssistantMessageRenderer = memo(function AssistantMessageRenderer({
  message,
}: {
  message: AssistantMessage;
}) {
  const kit = useChatKit();
  const { value } = useJsonParser(message.content ?? "", kit.schema);

  if (!value) return null;

  return (
    <div className="group/msg mt-2 flex w-full justify-start">
      <div className="magic-text-output w-full px-1 py-1">{kit.render(value)}</div>
    </div>
  );
});

export function CustomMessageRenderer({ message }: RenderMessageProps) {
  if (message.role === "assistant") {
    return <AssistantMessageRenderer message={message} />;
  }

  return (
    <div className="flex w-full justify-end">
      <Squircle className="w-full max-w-[64ch] px-4 py-3">
        <pre>{typeof message.content === "string" ? message.content : JSON.stringify(message.content, null, 2)}</pre>
      </Squircle>
    </div>
  );
}
```

按照这种方式划分渲染职责，生成式界面就能自然融入应用：

- CopilotKit 管理对话状态和传输。
- 自定义渲染器决定如何将助手数据呈现为界面。
- [Hashbrown](https://hashbrown.dev/) 将校验后的结构化数据转为具体的 React 元素。

## 渠道（Channels） {#channels}

驱动应用内助手的智能体也能作为机器人在 Slack 和其他消息平台上运行。[CopilotKit Channels](https://docs.copilotkit.ai/channels) 通过托管的 CopilotKit Intelligence 连接，将 LangChain 智能体接入消息平台。Intelligence 保管平台凭据并负责投递消息，由你的进程运行智能体。

> [!NOTE]
>
> Channels 需要在可长期运行的主机上使用 Node.js 22 或以上版本，并同时安装经过配套测试的 `@copilotkit/channels` 0.6.1 和 `@copilotkit/runtime` 1.65.0。渠道所连接的 LangChain 部署可以使用 Python 或 TypeScript。

> [!NOTE]
>
> 本页介绍如何将 Channels 与 LangChain 智能体配合使用。使用 LangGraph 后端接入 Slack 的完整步骤见[在 Slack 中连接并运行智能体](https://docs.copilotkit.ai/slack/langgraph-typescript/connect)。其他智能体后端和支持的平台见[渠道概览](https://docs.copilotkit.ai/channels)。

### 协作流程 {#how-it-fits-together}

CopilotKit Intelligence 管理 Slack、Microsoft Teams 等平台的连接与对应凭据。长期运行的 Channels 监听器负责智能体、工具及应用逻辑。每一轮对话都经过以下步骤：

1. 用户在 Slack 中向你的应用发消息。
2. Intelligence 使用为该渠道配置的凭据接收平台事件。
3. Intelligence 通过持久的网关连接将本轮交互传送给 Channels 监听器。
4. 监听器通过 [AG-UI](https://docs.ag-ui.com/) 运行 LangChain 智能体并渲染回复。
5. Intelligence 以 Slack 原生的 Block Kit 格式发回结果。

平台凭据不会进入智能体进程。在 [CopilotKit Intelligence](https://docs.copilotkit.ai/slack/intelligence) 中创建托管渠道并连接 Slack。Intelligence 会保存 Slack 凭据，并提供监听器所需的**渠道代码**（`CHANNEL_CODE`）和限定在当前项目的 **Intelligence API 密钥**（`INTELLIGENCE_API_KEY`）。

### 安装 {#install}

先安装经过配套测试的两个 SDK，再安装 TypeScript 工具：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install --save-exact @copilotkit/channels@0.6.1 @copilotkit/runtime@1.65.0
npm install -D tsx typescript @types/node
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add --save-exact @copilotkit/channels@0.6.1 @copilotkit/runtime@1.65.0
pnpm add -D tsx typescript @types/node
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add --exact @copilotkit/channels@0.6.1 @copilotkit/runtime@1.65.0
yarn add -D tsx typescript @types/node
```

使用 TypeScript 的 NodeNext 配置：

```json icon="settings" title="tsconfig.json" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["*.ts", "*.tsx"]
}
```

### 连接 LangChain 智能体 {#connect-your-langchain-agent}

按线程区分会话，每次为会话返回新的智能体，避免状态泄漏到其他 Slack 线程。LangSmith Agent Server 使用 LangGraph API，所以应使用 `@copilotkit/runtime/langgraph` 中的 `LangGraphAgent`，而不是 `HttpAgent`。将它指向[已经运行的部署](#extend-the-langgraph-deployment-with-a-custom-endpoint)：

```ts icon="robot" title="agent.ts" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// A fresh agent per conversation, keyed by thread.
export function makeAgent(threadId: string) {
  const agent = new LangGraphAgent({
    deploymentUrl: process.env.LANGGRAPH_DEPLOYMENT_URL!,
    graphId: "copilotkit_shadify", // the graph you deployed above
  });
  agent.threadId = threadId;
  return agent;
}
```

### 运行渠道监听器 {#run-the-channel-listener}

用 Intelligence 提供的 `Code` 声明渠道，将每条消息转交给智能体。创建 Node.js 监听器时就会连接渠道。请在创建监听器前注册进程关闭处理程序，这样即使在连接过程中按下 Ctrl+C，也能正确关闭渠道。

```ts icon="server" title="channel.ts" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createServer } from "node:http";

import { createChannel } from "@copilotkit/channels";
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

import { makeAgent } from "./agent.js";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

// `name` must match the Channel Code shown in CopilotKit Intelligence.
const channel = createChannel({
  name: required("CHANNEL_CODE"),
  identifyUser: "platform",
  agent: makeAgent,
});

// Each incoming message starts a turn; runAgent streams the reply back.
channel.onMessage(async ({ thread, message }) => {
  await thread.runAgent({
    prompt: message.contentParts?.length
      ? [
          ...(message.text ? [{ type: "text" as const, text: message.text }] : []),
          ...message.contentParts,
        ]
      : message.text,
    context: [{ description: "Originating platform", value: message.platform }],
  });
});

const intelligence = new CopilotKitIntelligence({
  apiKey: required("INTELLIGENCE_API_KEY"),
});

const runtime = new CopilotRuntime({
  agents: {},
  intelligence,
  channels: [channel],
});

// Wire teardown before the listener exists, because creating it starts the
// Channel. A Ctrl-C during the connect window then still tears it down.
let teardown: (() => Promise<void>) | undefined;
const shutdown = async () => {
  await teardown?.();
};
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

const listener = createCopilotNodeListener({
  runtime,
  basePath: "/api/copilotkit",
});
const channels = listener.channels;
const server = createServer(listener);
teardown = async () => {
  await channels.stop();
  if (server.listening) server.close();
};

// Creating the listener starts the Channel; there is no `channel.start()`.
// `ready()` is optional; inspect `status()` before reporting the Channel online.
await channels.ready({ timeoutMs: 30_000 });
if (channels.status().overall !== "online") {
  throw new Error("Slack Channel is not online");
}

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  console.log(`Slack Channel online; listening on :${port}`);
});
```

设置运行所需的密钥，再启动进程：

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
INTELLIGENCE_API_KEY=<project-api-key>
CHANNEL_CODE=support-slack
LANGGRAPH_DEPLOYMENT_URL=http://127.0.0.1:2024
PORT=3000
```

```bash Terminal theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
node --env-file=.env --import tsx channel.ts
```

进程连上后，渠道在 Intelligence 中的状态将由 **Waiting for runtime**（等待运行时）变为 **Online**（在线）。

### 其他平台 {#other-platforms}

托管的 Slack 集成已正式可用。托管的 Teams 集成只在受控范围内开放。Channels SDK 也提供 Teams、Discord、Telegram 和 WhatsApp 的直接适配器。当前支持的平台及各平台设置说明，参阅[渠道概览](https://docs.copilotkit.ai/slack)。

## 相关资源 {#resources}

- CopilotKit 文档中的 [Deep Agents 与 CopilotKit](https://docs.copilotkit.ai/langgraph/deep-agents)：从 Next.js、开发服务器到 **Deep Agent** 的端到端流程。
- [CopilotKit 的 LangGraph 功能](https://docs.copilotkit.ai/langgraph)：生成式界面、人工介入和共享状态。
- [LangGraph 部署](https://docs.langchain.com/oss/javascript/langgraph/deploy.md)：生产部署和开发服务器。

## 最佳实践 {#best-practices}

- **精简自定义端点。** 用它对接 CopilotKit 与图部署，不要重复图中已有的业务逻辑。
- **明确发送模式。** 每次挂载页面时，都应通过 `useAgentContext` 描述界面遵循的约定。
- **限制可用组件。** 只注册你希望模型使用的组件及属性。
- **先解析再渲染。** 用模式解析助手内容，通过后再渲染。
- **保持用户消息简单。** 只有助手消息需要结构化渲染器，用户消息仍可呈现为普通对话气泡。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/integrations/copilotkit.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
