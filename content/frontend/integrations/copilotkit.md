---
title: CopilotKit
titleZh: CopilotKit 集成
source: https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit
status: translated
---

# CopilotKit 集成

> 将 CopilotKit 与 LangGraph、Deep Agents 和 React 配合使用：配置自定义端点和 Python AG-UI 桥接层，渲染结构化生成式界面，并接入消息平台的渠道（Channels）。

[CopilotKit](https://www.copilotkit.ai/) 提供完整的 React 对话运行时。如果希望智能体返回**结构化界面数据**，它很适合与 LangGraph 配合使用。前端请求 CopilotKit 的运行时 URL，再把助手消息解析成动态 React 组件。

在这种架构中，LangGraph 部署提供图 API 和基于 FastAPI 的 AG-UI 桥接层。React 客户端调用独立的 Node.js CopilotKit 运行时，由后者向桥接层转发请求。

服务器端的 [`copilotkit`](https://pypi.org/project/copilotkit/) 包提供 [`CopilotKitMiddleware`](https://docs.copilotkit.ai)（CopilotKit 中间件）。它允许 LangGraph 图、LangChain 智能体或 [Deep Agent（深度智能体）](https://docs.langchain.com/oss/python/deepagents/overview.md) 使用 [Agent UI（AG-UI，智能体界面协议）](https://docs.ag-ui.com/) 与前端通信，流式传递工具与消息事件，并读写共享状态中的 **CopilotKit** 字段。TypeScript 项目通常将 CopilotKit 运行时与图 API 部署在一起。Python 项目在 LangGraph 部署中挂载 AG-UI FastAPI 桥接层，由前端接入独立的 Node.js CopilotKit 运行时。

这种方式适用于以下需求：

- 需要现成的对话运行时，不想手动接入 `stream.messages`。
- 需要与已部署的图一同运行的自定义服务器端点，以便支持特定服务提供商的行为。
- 需要从范围明确的组件注册表中选择组件，渲染结构化生成式界面。

[CopilotKit for LangGraph](https://docs.copilotkit.ai/langgraph) 还介绍了使用同一套中间件与客户端实现[生成式界面](https://docs.copilotkit.ai/langgraph/generative-ui)、[人工介入（Human-in-the-loop，HITL）](https://docs.copilotkit.ai/langgraph/human-in-the-loop)和[共享状态](https://docs.copilotkit.ai/langgraph/shared-state)的方法。

> [!NOTE]
>
> CopilotKit 专用的 API、界面模式和运行时配置，请参阅 [CopilotKit 文档](https://docs.copilotkit.ai/langgraph)。如果要构建深度智能体，可参阅其中的 [Deep Agents 与 CopilotKit](https://docs.copilotkit.ai/langgraph/deep-agents)教程。

## 工作原理 {#how-it-works}

CopilotKit 位于 React 应用和 LangGraph 部署之间。

前端将对话状态发送给 Node.js CopilotKit 运行时。运行时调用 LangGraph 部署中的 AG-UI FastAPI 桥接层，并返回助手消息，以及组件注册表可以渲染的结构化界面数据。

1. **按常规方式部署图。** 可以使用 LangSmith，也可以使用 LangGraph 开发服务器。
2. **通过 HTTP 应用扩展部署。** 在图 API 旁挂载 AG-UI FastAPI 桥接层。
3. **运行 Node.js CopilotKit 运行时。** 将 `HttpAgent` 指向桥接层，再用 `CopilotKit` 包裹前端并指定运行时 URL。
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

在 Python 方案中，CopilotKit 运行时是独立的 Node.js 进程。LangGraph 部署只运行图 API 和 AG-UI FastAPI 桥接层。参见[添加 CopilotKit 运行时](#add-the-copilotkit-runtime)。

## Python 服务器端的组件 {#what-you-get-on-the-python-server}

[`copilotkit`](https://pypi.org/project/copilotkit/) 及相关包负责在 LangGraph 部署与 CopilotKit 客户端之间建立桥接。

| 组件 | 用途 |
| - | - |
| `CopilotKitMiddleware` | 将 CopilotKit 和 AG-UI 的状态与请求接入智能体，包括前端的[工具调用](https://docs.langchain.com/oss/python/langchain/agents.md#tools)和上下文。将它添加到 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 或 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 的 `middleware` 列表。 |
| `CopilotKitState` 的子类 | 定义[自定义状态](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)：扩展 `CopilotKitState`，使图状态包含 CopilotKit 字段。 |
| `LangGraphAGUIAgent` | 将编译后的图与名称、描述封装在一起，交给运行时。 |
| `add_langgraph_fastapi_endpoint`（来自 [ag-ui-langgraph](https://pypi.org/project/ag-ui-langgraph/)） | 在图所在的同一个 [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview.md) 进程中接入 **FastAPI** AG-UI 桥接层。通过 [`langgraph.json` 中的自定义 `http` 应用](#extend-the-langgraph-deployment-with-a-custom-endpoint)挂载桥接层。React 客户端仍需独立的 Node.js [CopilotKit 运行时](#add-the-copilotkit-runtime)，由它通过 AG-UI 调用桥接层。 |

无论是用 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 创建智能体，还是用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 生成图，都将同一个 `CopilotKitMiddleware` 添加到 `middleware` 列表。若要给 `create_agent` 的图配置 `CopilotKitState` 和 FastAPI 桥接层，请看下面的 [Python `main.py` 示例](#extend-the-langgraph-deployment-with-a-custom-endpoint)。结构化生成式界面还需要额外的中间件，将 CopilotKit 状态映射到[结构化输出](https://docs.langchain.com/oss/python/langchain/agents.md#structured-output)策略。例如，客户端通过 `useAgentContext` 提供 `output_schema` 时，可参照同一节中的 `src/middleware.py` 示例。

将 `app` 挂载到 `langgraph.json` 的 `http` 配置下，即可沿用通常的 [LangGraph 或 LangSmith 部署流程](https://docs.langchain.com/oss/python/langgraph/deploy.md)。图 API 和 AG-UI FastAPI 桥接层由同一个进程提供。CopilotKit React 客户端连接 Node.js 运行时，再由后者调用桥接层。

## 安装 {#installation}

在后端安装端点所需的依赖：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add copilotkit ag-ui-langgraph fastapi uvicorn
```

中间件包与 Deep Agents 的依赖一起使用。请同时安装相应的[聊天模型](https://docs.langchain.com/oss/python/integrations/chat.md)包。本例使用 OpenAI：

```python pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U deepagents copilotkit langchain-openai
```

```python uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add deepagents copilotkit langchain-openai
```

前端调用的 CopilotKit 运行时是一个 Node.js 包，因此 Python 方案也需要一个小型 Node.js 服务器。下列版本搭配已经过测试。如果升级 `@copilotkit/runtime`，请安装该版本在依赖中指定的 `@ag-ui/client` 版本，以确保 `HttpAgent` 类型匹配：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add @copilotkit/runtime@1.73.3 @ag-ui/client@0.0.59
```

在前端应用中安装：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add @copilotkit/react-core @copilotkit/react-ui @hashbrownai/core @hashbrownai/react
```

## 将 CopilotKit 与 Deep Agent 配合使用 {#use-copilotkit-with-a-deep-agent}

在传给 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 的 `middleware` 列表中加入 `CopilotKitMiddleware`。它可以将前端工具调用路由到 CopilotKit，并将对话状态与图状态同步。在同一个列表中保留[已配置的其他中间件](https://docs.langchain.com/oss/python/deepagents/customization.md#middleware)。

编译后的图可以接入支持 CopilotKit 或 AG-UI 的进程，例如[下面的 FastAPI 方案](#extend-the-langgraph-deployment-with-a-custom-endpoint)，也可以按 CopilotKit 的 [Deep Agents 与 CopilotKit](https://docs.copilotkit.ai/langgraph/deep-agents)指南配置。如果在 `langgraph.json` 的 `graphs` 中注册了该智能体，不要给导出的智能体本身传入检查点保存器（Checkpointer）。[下面的 FastAPI 示例](#extend-the-langgraph-deployment-with-a-custom-endpoint)只给 AG-UI 路由使用的图副本配置检查点保存器。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from copilotkit import CopilotKitMiddleware


def get_weather(location: str) -> str:
    """Return a simple weather string for a location."""
    return f"The weather in {location} is sunny."


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[get_weather],
    middleware=[CopilotKitMiddleware()],  # AG-UI, frontend tools, and context
    system_prompt="You are a helpful research assistant.",
)
```

## 用自定义端点扩展 LangGraph 部署 {#extend-the-langgraph-deployment-with-a-custom-endpoint}

LangGraph 部署除了提供图服务，还能载入 HTTP 应用。因此，你可以在原有服务旁挂载额外的路由。

将 `langgraph.json` 中的 `http.app` 指向自定义应用的入口：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "copilotkit_shadify": "./main.py:agent"
  },
  "http": {
    "app": "./main.py:app"
  }
}
```

在 Python 中创建 `FastAPI` 应用，通过 CopilotKit 的 AG-UI 桥接层公开 LangGraph 智能体：

```python main.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any, TypedDict

from ag_ui_langgraph import add_langgraph_fastapi_endpoint
from copilotkit import CopilotKitMiddleware, CopilotKitState, LangGraphAGUIAgent
from fastapi import FastAPI
from langchain.agents import create_agent
from langgraph.checkpoint.memory import MemorySaver

from src.middleware import apply_structured_output_schema, normalize_context


class AgentState(CopilotKitState):
    pass


class AgentContext(TypedDict, total=False):
    output_schema: dict[str, Any]


agent = create_agent(
    model="openai:gpt-6.1-sol",
    middleware=[
        normalize_context,
        CopilotKitMiddleware(),
        apply_structured_output_schema,
    ],
    context_schema=AgentContext,
    state_schema=AgentState,
    system_prompt=(
        "You are a helpful UI assistant. Build visual responses using the "
        "available components."
    ),
)

app = FastAPI()

add_langgraph_fastapi_endpoint(
    app=app,
    agent=LangGraphAGUIAgent(
        name="copilotkit_shadify",
        description="A UI assistant that returns structured component payloads.",
        # The AG-UI bridge reads graph state, so this route needs a checkpointer.
        graph=agent.copy(update={"checkpointer": MemorySaver()}),
    ),
    path="/",
)
```

AG-UI 桥接层每次运行都要读取图状态，因此 FastAPI 路由背后的图需要一个检查点保存器。不要把保存器配置到 `agent` 本身：`agent` 也列在 `graphs` 中，LangGraph API 会为列出的图处理持久化，`langgraph dev` 会拒绝载入自带检查点保存器的已注册图。配置了 `MemorySaver` 的副本只服务 FastAPI 路由。它的线程保存在进程内存中，重启后会丢失，不在副本之间共享，也不会出现在部署的线程 API 中。如果该路由用于生产流量，请改用可持久化的[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

这个 HTTP 应用就是部署的扩展点。它挂载 AG-UI FastAPI 桥接层，不会替换下层的 LangGraph 部署。Node.js CopilotKit 运行时独立运行，参见[添加 CopilotKit 运行时](#add-the-copilotkit-runtime)。

Python 用中间件实现等效的结构化输出配置：规范化 CopilotKit 上下文，并把 `useAgentContext(...)` 提供的 `output_schema` 传到模型的结构化输出配置中。Hashbrown 生成的 Schema（结构定义）没有顶层 `title`，而 OpenAI 集成需要此字段来命名结构化输出的 Schema。因此，中间件会在缺少时补齐 `title` 和 `description`。

```python expandable src/middleware.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import json
from collections.abc import Mapping

from langchain.agents.middleware import before_agent, wrap_model_call
from langchain.agents.structured_output import ProviderStrategy


@wrap_model_call
async def apply_structured_output_schema(request, handler):
    schema = None
    runtime = getattr(request, "runtime", None)
    runtime_context = getattr(runtime, "context", None)

    if isinstance(runtime_context, Mapping):
        schema = runtime_context.get("output_schema")

    if schema is None and isinstance(getattr(request, "state", None), dict):
        copilot_context = request.state.get("copilotkit", {}).get("context")
        if isinstance(copilot_context, list):
            for item in copilot_context:
                if isinstance(item, dict) and item.get("description") == "output_schema":
                    schema = item.get("value")
                    break

    if isinstance(schema, str):
        try:
            schema = json.loads(schema)
        except json.JSONDecodeError:
            schema = None

    if isinstance(schema, dict):
        # OpenAI uses the top-level title as the structured output name.
        schema = {
            **schema,
            "title": schema.get("title") or "CopilotKitStructuredOutput",
            "description": schema.get("description")
            or "Structured response schema for the CopilotKit preview.",
        }
        request = request.override(
            response_format=ProviderStrategy(schema=schema, strict=True),
        )

    return await handler(request)


@before_agent
def normalize_context(state, runtime):
    copilotkit_state = state.get("copilotkit", {})
    context = copilotkit_state.get("context")

    if isinstance(context, list):
        normalized = [
            item.model_dump() if hasattr(item, "model_dump") else item
            for item in context
        ]
        return {"copilotkit": {**copilotkit_state, "context": normalized}}

    return None
```

这样，各部分的职责就分开了：

- LangGraph 继续负责图执行与持久化。
- CopilotKit 负责对话界面的运行时接口。
- 自定义端点在同一部署中将两者接通。

### 添加 CopilotKit 运行时 {#add-the-copilotkit-runtime}

FastAPI 路由使用 AG-UI 协议，而非 CopilotKit 运行时协议，因此前端不能直接调用它。将 `runtimeUrl` 指向 FastAPI 路由会报错 `runtime_info_fetch_failed`。请在一个小型 Node.js 服务器上运行 [CopilotKit 运行时](https://docs.copilotkit.ai/langgraph)，并将 `HttpAgent` 指向 FastAPI 路由。工具行为和智能体逻辑仍由 Python 图和中间件定义。

```ts server.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createServer } from "node:http";

import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

// The FastAPI route is mounted at the root of the LangGraph deployment.
const agentUrl = process.env.LANGGRAPH_DEPLOYMENT_URL || "http://127.0.0.1:2024";

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: agentUrl }),
  },
});

createServer(
  createCopilotNodeListener({
    runtime,
    basePath: "/api/copilotkit",
    cors: true,
  }),
).listen(4000);
```

与 LangGraph 部署一同启动运行时：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun server.ts
```

运行时会在 4000 端口提供 `/api/copilotkit`。可以设置 `VITE_RUNTIME_URL=http://localhost:4000/api/copilotkit`，或者让开发服务器将 `/api/copilotkit` 代理到 4000 端口。

这个运行时是应用内集成的基础。[Channels（消息渠道）](#channels)不走 FastAPI 路由，而是使用 `LangGraphAgent`，直接通过部署的图 API 连接到图。

## 搭建前端应用 {#structure-the-frontend-app}

在前端用 `CopilotKit` 包裹应用，并指定自定义运行时 URL：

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

这里有两项关键配置：

- `runtimeUrl="/api/copilotkit"` 让对话请求发送到自定义后端路由，而不是直接访问 LangGraph API。
- `useAgentContext(...)` 将界面 Schema 发送给智能体，让模型知道应返回什么样的结构化输出。

## 注册动态组件 {#register-the-dynamic-components}

组件注册表在 `useChatKit()` 中定义。可以在这里指定智能体可以用哪些组件，例如卡片、行、列、图表、代码块和按钮。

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

注册表就是智能体与界面之间的约定。模型生成的是结构化数据，必须符合注册的组件和它们的属性定义，不能输出任意 JSX。

## 将助手消息渲染为动态界面 {#render-assistant-messages-as-dynamic-ui}

收到助手响应后，自定义消息渲染器决定如何展示。在这个示例中：

- 根据界面组件库的 Schema，将助手消息解析成结构化 JSON。
- 将通过验证的结构化输出渲染为实际的 React 组件。
- 将用户消息渲染成普通的聊天气泡。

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

这种渲染方式由三部分配合完成：

- CopilotKit 管理对话状态与传输。
- 自定义渲染器决定如何根据助手响应生成界面。
- [Hashbrown](https://hashbrown.dev/) 将验证过的结构化数据转换为 React 元素。

## Channels（消息渠道） {#channels}

应用内助理使用的同一个智能体，也可以作为机器人运行在 Slack 等消息平台上。[CopilotKit Channels](https://docs.copilotkit.ai/channels) 通过托管的 CopilotKit Intelligence 连接，将 LangChain 智能体接入消息平台。平台凭据与消息投递由 Intelligence 管理，你的进程只负责运行智能体。

> [!NOTE]
>
> Channels 需要配套安装已共同测试过的 `@copilotkit/channels` 0.6.1 和 `@copilotkit/runtime` 1.65.0，并在长期运行的主机上使用 Node.js 22 或更新版本。渠道接入的 LangChain 部署可以使用 Python，也可以使用 TypeScript。

> [!NOTE]
>
> 本节介绍如何将 Channels 与 LangChain 智能体接通。如果需要基于 LangGraph 后端的完整 Slack 教程，请参阅[在 Slack 中连接并运行智能体](https://docs.copilotkit.ai/slack/langgraph-typescript/connect)。其他智能体后端及支持的平台，请参阅 [Channels 概览](https://docs.copilotkit.ai/channels)。

### 各部分如何配合 {#how-it-fits-together}

CopilotKit Intelligence 管理 Slack、Microsoft Teams 等平台的连接及凭据。持续运行的 Channels 监听器负责智能体、工具和应用逻辑。每个对话轮次的流程如下：

1. 用户在 Slack 中向应用发送消息。
2. Intelligence 使用为该渠道配置的凭据接收平台事件。
3. Intelligence 通过持久网关连接将这一轮消息交给 Channels 监听器。
4. 监听器通过 [AG-UI](https://docs.ag-ui.com/) 运行 LangChain 智能体并生成回复。
5. Intelligence 以原生 Slack Block Kit 格式将结果发回 Slack。

平台的凭据不会进入智能体进程。在 [CopilotKit Intelligence](https://docs.copilotkit.ai/slack/intelligence) 中创建托管渠道并连接 Slack 后，Intelligence 会保存 Slack 凭据，并为监听器提供 **渠道代码（Channel code）**（`CHANNEL_CODE`）以及范围限定在项目内的 **Intelligence API 密钥**（`INTELLIGENCE_API_KEY`）。

### 安装依赖 {#install}

先安装已配套测试过的 SDK 版本，再安装 TypeScript 工具：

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

使用 NodeNext 的 TypeScript 配置：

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

以线程为键，为每个对话返回一个新的智能体实例，避免状态在不同 Slack 线程间串用。LangSmith Agent Server 使用 LangGraph API，因此应选用 `@copilotkit/runtime/langgraph` 中的 `LangGraphAgent`，而不是 `HttpAgent`。将它指向[已经运行的部署](#extend-the-langgraph-deployment-with-a-custom-endpoint)：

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

用 Intelligence 提供的 `Code` 声明渠道，并将每条消息交给智能体。创建 Node.js 监听器时就会建立渠道连接。先注册进程退出时的清理逻辑，再创建监听器。这样，即使在连接过程中按下 Ctrl-C，渠道也能正常关闭。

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

配置运行所需的密钥，然后启动进程：

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
INTELLIGENCE_API_KEY=<project-api-key>
CHANNEL_CODE=support-slack
LANGGRAPH_DEPLOYMENT_URL=http://127.0.0.1:2024
PORT=3000
```

```bash Terminal theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
node --env-file=.env --import tsx channel.ts
```

连接成功后，Intelligence 中的渠道状态会从 **Waiting for runtime（等待运行时）**变为 **Online（在线）**。

### 其他平台 {#other-platforms}

托管的 Slack 集成已正式开放，托管的 Teams 集成仍限制开放范围。Channels SDK 还提供适用于 Teams、Discord、Telegram 和 WhatsApp 的直接适配器。请参阅 [Channels 概览](https://docs.copilotkit.ai/slack)，了解当前支持的平台及各自的配置方法。

## 相关资料 {#resources}

- [Deep Agents 与 CopilotKit](https://docs.copilotkit.ai/langgraph/deep-agents)：CopilotKit 的端到端教程，涵盖 Next.js、开发服务器和 Deep Agent。
- [CopilotKit 的 LangGraph 功能](https://docs.copilotkit.ai/langgraph)：生成式界面、人工介入和共享状态。
- [部署 LangGraph](https://docs.langchain.com/oss/python/langgraph/deploy.md)：生产部署和开发服务器。

## 最佳实践 {#best-practices}

- **让自定义端点保持简单。** 端点只负责衔接 CopilotKit 与图部署，不要重复实现图中的业务逻辑。
- **显式发送 Schema。** 每次页面挂载时，用 `useAgentContext` 描述界面约定。
- **限制组件范围。** 只公开希望模型使用的组件和属性。
- **先解析，后渲染。** 解析助手内容并验证其符合 Schema 后，再生成界面。
- **保持用户消息简单。** 只有助手消息需要结构化渲染器；用户消息可用普通聊天气泡。

***

如需实时查询，可通过 MCP [连接这份文档](https://docs.langchain.com/use-these-docs.md)与所用的智能体。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/integrations/copilotkit.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
