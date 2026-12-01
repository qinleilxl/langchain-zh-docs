---
title: "Quickstart"
titleZh: "快速入门"
source: https://docs.langchain.com/oss/javascript/langchain/quickstart
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 快速入门

> 几分钟内构建你的第一个智能体。

本指南将带你在几分钟内创建一个功能完整的 AI 智能体。

**供 AI 编程助手使用的提示词：构建 LangChain 快速入门智能体**

请遵循 LangChain 快速入门，在当前工作目录中构建一个基础的 LangChain 智能体。

## 第 1 步：阅读指南 {#step-1-read-the-guide}

判断项目使用 Python 还是 TypeScript/JavaScript。获取并遵循相应指南；包名、模型标识符字符串和代码以该指南为准：

* Python：[Python 快速入门](https://docs.langchain.com/oss/python/langchain/quickstart.md)
* TypeScript：[TypeScript 快速入门](https://docs.langchain.com/oss/javascript/langchain/quickstart.md)

## 第 2 步：安装依赖 {#step-2-install-dependencies}

沿用项目已有的包管理器（`uv`、`pip`、`npm`、`pnpm`、`yarn` 或 `bun`）安装指南中的包。如果项目本来就固定依赖版本，请优先固定当前稳定版本，而不是使用会随时变动的 `latest` 标签。

## 第 3 步：配置模型凭证 {#step-3-configure-model-credentials}

检查是否已设置受支持供应商的 API 密钥（例如 `OPENAI_API_KEY`、`GOOGLE_API_KEY` 或 `ANTHROPIC_API_KEY`）。如果没有，请先询问用户选用哪个供应商，再停下来等用户创建密钥并将其设置在 Shell 环境或 `.env` 文件中。不要编造、硬编码或提交 API 密钥。

## 第 4 步：实现基础智能体 {#step-4-implement-the-basic-agent}

实现指南中的「构建基础智能体」示例：使用 `create_agent`、`get_weather` 等简单工具、一段简短的系统提示词和一次 `invoke` 调用。使用用户所选供应商的模型标识符字符串。打印最终消息的内容（Python：`.content_blocks`），供用户验证运行结果。

## 第 5 步（可选）：设置 LangSmith 追踪 {#step-5-optional-langsmith-tracing}

询问用户是否需要追踪。如果需要，按[创建智能体](https://docs.langchain.com/langsmith/create-an-agent.md)指南在基于智能体的工作区中注册一个智能体。让用户设置 `LANGSMITH_AGENT_ID`、`LANGSMITH_AGENT_ENVIRONMENT`、`LANGSMITH_TRACING=true` 和 `LANGSMITH_API_KEY`，然后重新运行。不要编造 LangSmith 密钥。

## 规则 {#rules}

* 仅完成本快速入门的内容。不要额外加入无关框架、评估或生产部署。
* 按照指南，优先使用 `langchain.agents` / `langchain` 提供的 `create_agent`。
* 密钥、供应商选择或项目惯例不明确时，先询问，不要猜测。

> [!TIP]
>
> **在使用 AI 编程助手？**
>
> * 安装 [LangChain Docs MCP 服务器](https://docs.langchain.com/use-these-docs.md)，让你的智能体能查找最新的 LangChain 文档和示例。
>
>   **供 AI 编程助手使用的提示词：连接 LangChain 文档 MCP 服务器**
>
>   请把两个 LangChain 文档 MCP 服务器都连接到我的编程助手，让它能查找最新的 LangChain、LangGraph 和 LangSmith 文档与 API 参考。
>
>   需添加的服务器：
>
>   * `docs-langchain`：[https://docs.langchain.com/mcp](https://docs.langchain.com/mcp)
>   * `reference-langchain`：[https://reference.langchain.com/mcp](https://reference.langchain.com/mcp)
>
>   判断我正在使用哪一种智能体或编辑器（Claude Code、Cursor、Codex CLI、Claude Desktop、Deep Agents Code、VS Code、Antigravity 或其他兼容 MCP 的客户端）。根据[文档](https://docs.langchain.com/use-these-docs.md)，使用对应的配置方法：
>
>   * Claude Code：对两个服务器分别执行 `claude mcp add --transport http`。默认仅在项目范围内配置；只有我要求全局访问时才使用 `--scope user`。
>   * Codex CLI：对每个服务器 URL 执行 `codex mcp add`。
>   * Cursor、Deep Agents Code、VS Code 或 Antigravity：按文档中对应客户端的字段名，把两个服务器的配置项都合并到 MCP 设置 JSON 中。
>   * Claude Desktop：打开 Settings > Connectors，把两个 URL 都添加进去。
>
>   不要自行编造其他 MCP URL。配置后确认两台服务器均已列出且可以连接。
> * 安装 [LangChain Skills](https://github.com/langchain-ai/langchain-skills)，改善智能体处理 LangChain 生态相关任务的表现。
>
>   **供 AI 编程助手使用的提示词：安装 LangChain Skills**
>
>   请为我的编程助手安装 LangChain Skills，以便更好地处理 LangChain、LangGraph 和 Deep Agents 任务。
>
>   使用 [LangChain Skills 仓库](https://github.com/langchain-ai/langchain-skills)提供的 Agent Skills 安装命令：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes
>   ```
>
>   如果我要求全局安装，请改用：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes --global
>   ```
>
>   判断我正在使用哪一种智能体或编辑器。如果我使用 Claude Code 并偏好插件方式，请按该仓库的 README 通过插件市场安装（先执行 `/plugin marketplace add`，再执行 `/plugin install`）。不要自行编造其他技能包名或安装 URL。安装后，确认智能体能使用这些技能。

## 安装依赖 {#install-dependencies}

要跟着示例操作，请安装以下依赖：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install langchain @langchain/core
# Requires Node.js 22+
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add langchain @langchain/core
# Requires Node.js 22+
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add langchain @langchain/core
# Requires Node.js 22+
```

```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add langchain @langchain/core
# Requires Bun v1.0.0+
```

## 设置 API 密钥 {#set-up-api-keys}

从[任一受支持的模型供应商](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)（例如 Google Gemini 或 OpenAI）获取 API 密钥。

在 Shell 环境或 `.env` 文件中设置 API 密钥，例如：

> [tab] OpenAI
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export OPENAI_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> OPENAI_API_KEY=your-api-key
> ```

> [tab] Google Gemini
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export GOOGLE_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> GOOGLE_API_KEY=your-api-key
> ```

> [tab] Claude (Anthropic)
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export ANTHROPIC_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ANTHROPIC_API_KEY=your-api-key
> ```

> [tab] OpenRouter
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export OPENROUTER_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> OPENROUTER_API_KEY=your-api-key
> ```

> [tab] Fireworks
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export FIREWORKS_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> FIREWORKS_API_KEY=your-api-key
> ```

> [tab] Baseten
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export BASETEN_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> BASETEN_API_KEY=your-api-key
> ```

> [tab] Ollama
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Local: Ollama must be running (https://ollama.com)
> # Cloud: Set your Ollama API key for hosted inference
> export OLLAMA_API_KEY="your-api-key"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Local: Ollama must be running (https://ollama.com)
> # Cloud: Set your Ollama API key for hosted inference
> OLLAMA_API_KEY=your-api-key
> ```

> [tab] Azure
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export AZURE_OPENAI_API_KEY="your-api-key"
> export AZURE_OPENAI_ENDPOINT="https://your-resource.openai.azure.com"
> export AZURE_OPENAI_DEPLOYMENT_NAME="your-deployment"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> AZURE_OPENAI_API_KEY=your-api-key
> AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
> AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment
> ```

> [tab] AWS Bedrock
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export AWS_ACCESS_KEY_ID="your-access-key"
> export AWS_SECRET_ACCESS_KEY="your-secret-key"
> export AWS_REGION="us-east-1"
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> AWS_ACCESS_KEY_ID=your-access-key
> AWS_SECRET_ACCESS_KEY=your-secret-key
> AWS_REGION=us-east-1
> ```

> [tab] HuggingFace
>
> ```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export HUGGINGFACEHUB_API_TOKEN="hf_..."
> ```
>
> ```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> HUGGINGFACEHUB_API_TOKEN=hf_...
> ```

> [tab] 其他供应商
>
> 查看所有受支持的[聊天模型集成](https://docs.langchain.com/oss/javascript/integrations/chat.md)。

要加载 `.env` 文件，请使用 [`dotenv`](https://www.npmjs.com/package/dotenv)（`import "dotenv/config"`）。

> [!TIP]
>
> 如果使用 LangSmith [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，发往供应商的请求会通过 LangSmith 转发。此时请使用网关密钥作为 API 密钥。

## 构建基础智能体 {#build-a-basic-agent}

先创建一个能回答问题并调用工具的简单智能体。下例使用你选定的语言模型，把一个简单的天气查询函数注册为工具，并通过一段简短的提示词引导智能体的行为：

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "google:gemini-2.5-flash-lite",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts Claude (Anthropic) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "claude-sonnet-4-6",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "openrouter:anthropic/claude-sonnet-4-6",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/qwen3p5-397b-a17b",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "ollama:devstral-2",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts Azure theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "azure_openai:gpt-6.1-sol",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

```ts AWS Bedrock theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import * as z from "zod";

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const agent = createAgent({
  model: "bedrock:gpt-6.1-sol",
  tools: [getWeather],
});

console.log(
  await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
  })
);
```

运行这段代码并向智能体询问旧金山的天气时，智能体会结合你的输入和已有上下文来理解问题。
它会识别出你要查询的城市是旧金山，并把这个城市名作为参数传给天气工具。

> [!TIP]
>
> 更改模型名称并配置相应的 API 密钥，即可使用[任一受支持的模型](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)。也可以用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 查看智能体的运行过程。请按照[追踪快速入门](https://docs.langchain.com/langsmith/trace-with-langchain.md)完成配置。
>
> 也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 构建能处理实际任务的智能体 {#build-a-real-world-agent}

接下来，你将构建一个研究型智能体，让它能够回答有关文本文件的问题。
这个示例将介绍以下概念：

1. 写出**详细的系统提示词**，更好地引导智能体的行为。
2. **创建工具**，访问外部数据。
3. **配置模型**，获得更一致的响应。
4. 加入**对话记忆**，支持多轮对话。
5. 使用 **Deep Agents** 的内置功能。
6. **测试**智能体。

**1. 定义系统提示词**

系统提示词决定智能体的角色和行为。请写得具体、可执行：

```ts wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const SYSTEM_PROMPT = `You are a literary data assistant.

## Capabilities

- \`fetch_text_from_url\`: loads document text from a URL into the conversation.
Do not guess line counts or positions—ground them in tool results from the saved file.`;
```

**2. 创建工具**

[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)让模型可以调用你定义的函数，与外部系统交互。
工具可以依赖[运行时上下文](https://docs.langchain.com/oss/javascript/langchain/runtime.md)，也可以读写[智能体记忆](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)。

本例使用一个工具从指定 URL 加载文档：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "@langchain/core/tools";
import { createAgent, initChatModel } from "langchain";
import { z } from "zod";

const fetchTextFromUrl = tool(
    async ({ url }: { url: string }): Promise<string> => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 120_000);
        try {
            const resp = await fetch(url, {
                headers: {
                "User-Agent": "Mozilla/5.0 (compatible; quickstart-research/1.0)",
                },
                signal: controller.signal,
            });
            if (!resp.ok) {
                return `Fetch failed: HTTP ${resp.status} ${resp.statusText}`;
            }
            return await resp.text();
        } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            return `Fetch failed: ${msg}`;
        } finally {
            clearTimeout(timeoutId);
        }
    },
    {
        name: "fetch_text_from_url",
        description: "Fetch the document from a URL.",
        schema: z.object({ url: z.string().url() }),
    },
);
```

> [!NOTE]
>
> [Zod](https://zod.dev/) 是一个用于验证和解析预定义模式的库。你可以用它定义工具的输入模式，确保智能体用正确的参数调用工具。
>
> 你也可以将 `schema` 属性定义为 [JSON Schema](https://json-schema.org/overview/what-is-jsonschema) 对象。请注意，JSON Schema **不会**在运行时执行验证。
>
> > [accordion] 示例：用 JSON Schema 定义工具输入
> >
> > ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > import { tool } from "@langchain/core/tools";
> >
> > const fetchTextFromUrl = tool(
> > async ({ url }: { url: string }): Promise<string> => {
> >     const controller = new AbortController();
> >     const timeoutId = setTimeout(() => controller.abort(), 120_000);
> >     try {
> >     const resp = await fetch(url, {
> >         headers: {
> >         "User-Agent": "Mozilla/5.0 (compatible; quickstart-research/1.0)",
> >         },
> >         signal: controller.signal,
> >     });
> >     if (!resp.ok) {
> >         return `Fetch failed: HTTP ${resp.status} ${resp.statusText}`;
> >     }
> >     return await resp.text();
> >     } catch (e) {
> >     const msg = e instanceof Error ? e.message : String(e);
> >     return `Fetch failed: ${msg}`;
> >     } finally {
> >     clearTimeout(timeoutId);
> >     }
> > },
> > {
> >     name: "fetch_text_from_url",
> >     description: "Fetch the document from a URL.",
> >     schema: {
> >     type: "object",
> >     properties: {
> >         url: {
> >         type: "string",
> >         description: "The URL of the document to fetch.",
> >         format: "uri",
> >         },
> >     },
> >     required: ["url"],
> >     },
> > },
> > );
> > ```

**3. 配置模型**

根据使用场景为[语言模型](https://docs.langchain.com/oss/javascript/langchain/models.md)设置合适的参数。例如：

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("gpt-6.1-sol", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

```ts Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("gemini-3.1-pro-preview", {
  modelProvider: "google",
  temperature: 0.5,
  timeout: 600_000,
  maxTokens: 25000,
});
```

```ts Claude (Anthropic) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("claude-sonnet-4-6", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("openrouter:anthropic/claude-sonnet-4-6", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel(
  "fireworks:accounts/fireworks/models/qwen3p5-397b-a17b",
  { temperature: 0.5, timeout: 300, maxTokens: 25000 }
);
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("baseten:zai-org/GLM-5.2", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("ollama:devstral-2", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

```ts Azure theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("azure_openai:gpt-6.1-sol", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

```ts AWS Bedrock theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { initChatModel } from "langchain";

const model = await initChatModel("bedrock:gpt-6.1-sol", {
  temperature: 0.5,
  timeout: 300,
  maxTokens: 25000,
});
```

不同模型和供应商的初始化参数可能不同。具体用法请参阅各自的参考文档。

**4. 添加记忆**

为智能体添加[记忆](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)，让它在多次交互之间保留状态，
从而记住之前的对话和上下文。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";

const checkpointer = new MemorySaver();
```

> [!NOTE]
>
> 在生产环境中，请使用持久化的检查点保存器，将消息历史记录保存到数据库。
> 详见[添加和管理记忆](https://docs.langchain.com/oss/javascript/langgraph/add-memory.md#manage-short-term-memory)。

**5. 创建并运行智能体**

现在把前面准备好的组件组合成智能体，并运行它。

构建智能体有两种选择：LangChain 智能体和 Deep Agents。
两者都能让你精细控制工具、记忆等组件。
主要区别在于，Deep Agents 已经内置规划、文件系统工具和子智能体等常用功能。

想用尽可能少的配置获得更多功能，可以选择 Deep Agents；需要精细控制各组件时，可以选择 LangChain 智能体。

要在这一步比较两种方式，请先安装 `deepagents` 包：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install deepagents
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add deepagents
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add deepagents
```

```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
bun add deepagents
```

> [!WARNING]
>
> 此示例会把《了不起的盖茨比》全文发送给模型，可能要一两分钟才能得到响应。下一步会展示示例输出。

现在试试这两种方式：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async function main() {
    const agent = createAgent({
        model,
        tools: [fetchTextFromUrl],
        systemPrompt: SYSTEM_PROMPT,
        checkpointer,
    });

    const deepAgent = createDeepAgent({
        model,
        tools: [fetchTextFromUrl],
        systemPrompt: SYSTEM_PROMPT,
        checkpointer,
    });

    const content = `Project Gutenberg hosts a full plain-text copy of F. Scott Fitzgerald's The Great Gatsby.
    URL: https://www.gutenberg.org/files/64317/64317-0.txt

    Answer as much as you can:

    1) How many lines in the complete Gutenberg file contain the substring \`Gatsby\` (count lines, not occurrences within a line, each line ends with a line break).
    2) The 1-based line number of the first line in the file that contains \`Daisy\`.
    3) A two-sentence neutral synopsis.

    Do your best on (1) and (2). If at any point you realize you cannot **verify** an exact answer with
    your available tools and reasoning, do not fabricate numbers: use \`null\` for that field and spell out
    the limitation in \`how_you_computed_counts\`. If you encounter any errors please report what the error was and what the error message was.`;

    console.log("Running createAgent...");
    const agentResult = await agent.invoke(
        { messages: [{ role: "user", content }] },
        { configurable: { thread_id: "great-gatsby-lc" } },
    );
    console.log("Running createDeepAgent...");
    const deepAgentResult = await deepAgent.invoke(
        { messages: [{ role: "user", content }] },
        { configurable: { thread_id: "great-gatsby-da" } },
    );

    const agentMessages = agentResult.messages;
    const deepMessages = deepAgentResult.messages;
    console.log("\ncreateAgent:");
    console.log(agentMessages[agentMessages.length - 1]!.contentBlocks);
    console.log("\ncreateDeepAgent:");
    console.log(deepMessages[deepMessages.length - 1]!.contentBlocks);
}

main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
```

展开下方的完整示例，即可查看整合后的可运行脚本：

<details><summary>完整示例代码</summary>

```ts wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createDeepAgent } from "deepagents";
import { tool } from "@langchain/core/tools";
import { createAgent, initChatModel } from "langchain";
import { z } from "zod";
const SYSTEM_PROMPT = `You are a literary data assistant.

## Capabilities

- \`fetch_text_from_url\`: loads document text from a URL into the conversation.
Do not guess line counts or positions—ground them in tool results from the saved file.`;

const fetchTextFromUrl = tool(
    async ({ url }: { url: string }): Promise<string> => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 120_000);
        try {
            const resp = await fetch(url, {
                headers: {
                    "User-Agent": "Mozilla/5.0 (compatible; quickstart-research/1.0)",
                },
                signal: controller.signal,
            });
            if (!resp.ok) {
                return `Fetch failed: HTTP ${resp.status} ${resp.statusText}`;
            }
            return await resp.text();
        } catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            return `Fetch failed: ${msg}`;
        } finally {
           clearTimeout(timeoutId);
        }
    },
    {
        name: "fetch_text_from_url",
        description: "Fetch the document from a URL.",
        schema: z.object({ url: z.string().url() }),
    },
);

const model = await initChatModel("gemini-3.1-pro-preview", {
    modelProvider: "google",
    temperature: 0.5,
    timeout: 600_000,
    maxTokens: 25000,
    streaming: true,
});

const checkpointer = new MemorySaver();

async function main() {
    const agent = createAgent({
        model,
        tools: [fetchTextFromUrl],
        systemPrompt: SYSTEM_PROMPT,
        checkpointer,
    });

    const deepAgent = createDeepAgent({
        model,
        tools: [fetchTextFromUrl],
        systemPrompt: SYSTEM_PROMPT,
        checkpointer,
    });

    const content = `Project Gutenberg hosts a full plain-text copy of F. Scott Fitzgerald's The Great Gatsby.
    URL: https://www.gutenberg.org/files/64317/64317-0.txt

    Answer as much as you can:

    1) How many lines in the complete Gutenberg file contain the substring \`Gatsby\` (count lines, not occurrences within a line, each line ends with a line break).
    2) The 1-based line number of the first line in the file that contains \`Daisy\`.
    3) A two-sentence neutral synopsis.

    Do your best on (1) and (2). If at any point you realize you cannot **verify** an exact answer with
    your available tools and reasoning, do not fabricate numbers: use \`null\` for that field and spell out
    the limitation in \`how_you_computed_counts\`. If you encounter any errors please report what the error was and what the error message was.`;

    console.log("Running createAgent...");
    const agentResult = await agent.invoke(
        { messages: [{ role: "user", content }] },
        { configurable: { thread_id: "great-gatsby-lc" } },
    );
    console.log("Running createDeepAgent...");
    const deepAgentResult = await deepAgent.invoke(
        { messages: [{ role: "user", content }] },
        { configurable: { thread_id: "great-gatsby-da" } },
    );

    const agentMessages = agentResult.messages;
    const deepMessages = deepAgentResult.messages;
    console.log("\ncreateAgent:");
    console.log(agentMessages[agentMessages.length - 1]!.contentBlocks);
    console.log("\ncreateDeepAgent:");
    console.log(deepMessages[deepMessages.length - 1]!.contentBlocks);
}

main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
```

</details>

**6. 查看结果**

输出会因所用模型和每次运行的情况而有所不同。

> [tab] LangChain 智能体
>
> ```txt wrap expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> **1) Number of lines containing `Gatsby`:** `null`
>
> **2) First line containing `Daisy`:** `null`
>
> **3) Synopsis:**
> The Great Gatsby follows the mysterious millionaire Jay Gatsby and his obsession with reuniting with his former lover, Daisy Buchanan, as narrated by his neighbor Nick Carraway. Set against the backdrop of the Roaring Twenties on Long Island, the novel explores themes of wealth, class, and the elusive nature of the American Dream.
>
> **how_you_computed_counts:**
> I successfully fetched the full text of the eBook using the `fetch_text_from_url` tool. However, because I do not have access to a code execution environment (like Python) or text-processing tools (like `grep`), I cannot deterministically split the text by line breaks, iterate through the thousands of lines, and verify the exact line numbers or match counts. LLMs cannot reliably perform exact line-counting or indexing over massive texts within their context window without external computational tools. As instructed, rather than fabricating or guessing a number, I have output `null` for the exact counts and positions.
> ```

> [tab] Deep Agents
>
> ```txt wrap expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Based on the text fetched directly from the Gutenberg URL and analyzed using filesystem search tools, here are the answers to your questions:
>
> **1) Lines containing the substring `Gatsby`**
> **258** lines contain the exact substring `Gatsby`.
>
> **2) First line containing `Daisy`**
> Line **181** is the first line in the file that contains the exact substring `Daisy`.
> *(For context, the line reads: "Buchanans. Daisy was my second cousin once removed, and I’d known Tom")*
>
> **3) Two-sentence neutral synopsis**
> *The Great Gatsby* follows the mysterious millionaire Jay Gatsby and his obsessive pursuit to reunite with his former lover, Daisy Buchanan, in 1920s Long Island. The story is narrated by Nick Carraway, who observes the tragic consequences of Gatsby's relentless ambition and the shallow materialism of the era's wealthy elite.
>
> ***
>
> **How counts were computed:**
> When fetching the document from the URL, the file was too large for the standard output and was automatically saved to the local filesystem by the system (`/large_tool_results/x246ax2x`). I then used the `grep` tool to search the saved file for the exact literal substrings `Gatsby` and `Daisy`. The `grep` tool returned every matching line along with its 1-based line number. I manually counted the exact number of lines returned for `Gatsby` (which totaled 258) and identified the first line number returned for `Daisy` (which was 181). I also verified there were no uppercase variations (`GATSBY` or `DAISY`) that would have been missed. No errors were encountered during this process.
> ```

对照两种输出可以看到，LangChain 智能体缺少验证精确结果所需的工具，因此只能给出估计，或像上例一样在无法确认时返回 `null`。运行时还可能遇到提示词过长的错误。

使用 Deep Agents 时，智能体可以：

1. **制定计划**：用内置的 [`write_todos`](https://docs.langchain.com/oss/javascript/deepagents/harness#task-planning) 工具拆解研究任务。
2. **加载文件**：调用 `fetch_text_from_url` 工具收集信息。
3. **管理上下文**：使用文件系统工具 [`grep`](https://docs.langchain.com/oss/javascript/deepagents/harness#virtual-filesystem-access) 和 [`read_file`](https://docs.langchain.com/oss/javascript/deepagents/harness#virtual-filesystem-access)。
4. **启动子智能体**：按需把复杂的子任务交给专门的子智能体处理。

要让 LangChain 智能体实现类似的效果，需要自行实现更多功能，也可以在实现时按需求定制。

## 追踪智能体调用 {#trace-agent-calls}

> [!NOTE]
>
> 在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，首次发送追踪记录前，请先[创建智能体](https://docs.langchain.com/langsmith/create-an-agent.md)。按[指定智能体和环境](https://docs.langchain.com/langsmith/log-traces-to-agent.md)的说明选择相应的标识符和环境。如果某个集成需要 `project_name`，可使用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

用 LangChain 构建的复杂智能体通常会多次调用大语言模型。随着智能体越来越复杂，能看清它每一步在做什么就很重要。建议使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 查看运行过程。

注册 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 账号，并设置以下环境变量以开始记录追踪信息：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_AGENT_ID="<your-agent-id>"
export LANGSMITH_AGENT_ENVIRONMENT="local"
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

设置完成后，再运行一次脚本，即可在 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-quickstart) 中查看智能体调用的详情。

> [!TIP]
>
> 如需了解如何使用 LangSmith 追踪智能体，请参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/trace-with-langchain.md)。
>
> 也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，让它监控追踪记录、发现问题并提出修复建议。

## 后续步骤 {#next-steps}

你现在已经构建了可以完成以下任务的智能体：

* **理解上下文**，记住此前的对话。
* **使用工具**，按需调用外部功能。
* **提供结构化响应**，保持输出格式一致。
* **处理与用户有关的信息**，通过上下文获取所需数据。
* **保留对话状态**，支持多次交互。
* **制定计划、开展研究并整合信息**（仅 Deep Agents）。

接下来可以了解：

* **LangChain 智能体**：[添加和管理记忆](https://docs.langchain.com/oss/javascript/langgraph/add-memory.md#manage-short-term-memory)、[部署到生产环境](https://docs.langchain.com/oss/javascript/langgraph/deploy.md)。
* **Deep Agents**：[定制选项](https://docs.langchain.com/oss/javascript/deepagents/customization.md)、[持久化记忆](https://docs.langchain.com/oss/javascript/deepagents/memory.md)、[部署到生产环境](https://docs.langchain.com/oss/javascript/langgraph/deploy.md)。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获取答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/quickstart.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
