---
title: Build a SQL agent
titleZh: 构建 SQL 智能体
source: https://docs.langchain.com/oss/javascript/langchain/sql-agent
status: translated
---

> ## 文档索引
> 获取完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先从索引中查找相关页面。

# 构建 SQL 智能体

## 概览 {#overview}

本教程将介绍如何使用 LangChain [智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)，构建能够回答 SQL 数据库相关问题的智能体。

智能体大致会执行以下步骤：

1. 从数据库获取可用表及其结构。
2. 判断哪些表与问题相关。
3. 获取相关表的结构。
4. 根据问题和表结构生成查询。
5. 用大语言模型复查查询是否存在常见错误。
6. 执行查询并返回结果。
7. 修复数据库引擎报出的错误，直到查询成功。
8. 根据结果组织回答。

> [!WARNING]
>
> 为 SQL 数据库搭建问答系统，需要执行模型生成的 SQL 查询。这本身就有风险。请始终遵循最小权限原则，只给数据库连接授予智能体完成任务所需的权限。这可以减少模型驱动系统的风险，但无法消除风险。

### 相关概念 {#concepts}

本教程涵盖以下概念：

* 用于读取 SQL 数据库的[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)
* LangChain [智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)
* [人工介入（human-in-the-loop）](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)流程

## 准备工作 {#setup}

**1. 安装依赖**

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm i langchain @langchain/core sqlite3 zod
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add langchain @langchain/core sqlite3 zod
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add langchain @langchain/core sqlite3 zod
```

**2. 配置 LangSmith**

配置 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-sql-agent)，以便查看链或智能体的内部执行过程。然后设置以下环境变量：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

## 构建自己的 SQL 智能体 {#build-your-sql-agent}

**1. 选择大语言模型**

请选择支持[工具调用](https://docs.langchain.com/oss/javascript/integrations/providers/overview.md)的模型：

> [tab] OpenAI
>
> 👉 阅读 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/openai.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/openai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/openai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/openai
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/openai
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.OPENAI_API_KEY = "your-api-key";
>
> const model = await initChatModel("gpt-6.1-sol");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatOpenAI } from "@langchain/openai";
>
> const model = new ChatOpenAI({
>   model: "gpt-6.1-sol",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Anthropic
>
> 👉 阅读 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/anthropic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/anthropic
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/anthropic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/anthropic
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.ANTHROPIC_API_KEY = "your-api-key";
>
> const model = await initChatModel("claude-sonnet-4-6");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatAnthropic } from "@langchain/anthropic";
>
> const model = new ChatAnthropic({
>   model: "claude-sonnet-4-6",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Azure
>
> 👉 阅读 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/azure.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/azure
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/azure
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/azure
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/azure
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.AZURE_OPENAI_API_KEY = "your-api-key";
> process.env.AZURE_OPENAI_ENDPOINT = "your-endpoint";
> process.env.OPENAI_API_VERSION = "your-api-version";
>
> const model = await initChatModel("azure_openai:gpt-6.1-sol");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { AzureChatOpenAI } from "@langchain/openai";
>
> const model = new AzureChatOpenAI({
>   model: "gpt-6.1-sol",
>   azureOpenAIApiKey: "your-api-key",
>   azureOpenAIApiEndpoint: "your-endpoint",
>   azureOpenAIApiVersion: "your-api-version"
> });
> ```

> [tab] Google Gemini
>
> 👉 阅读 [ChatGoogle 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/google.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/google
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/google
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/google
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/google
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.GOOGLE_API_KEY = "your-api-key";
>
> const model = await initChatModel("google:gemini-4-hydrogen");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatGoogle } from "@langchain/google/node";
>
> const model = new ChatGoogle({
>   model: "gemini-4-hydrogen",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Bedrock Converse
>
> 👉 阅读 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/bedrock_converse.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/aws
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/aws
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/aws
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/aws
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> // Follow the steps here to configure your credentials:
> // https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> const model = await initChatModel("bedrock:gpt-6.1-sol");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatBedrockConverse } from "@langchain/aws";
>
> // Follow the steps here to configure your credentials:
> // https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> const model = new ChatBedrockConverse({
>   model: "gpt-6.1-sol",
>   region: "us-east-2"
> });
> ```

下文示例中的输出来自 OpenAI 模型。

**2. 配置数据库**

本教程会创建一个 [SQLite 数据库](https://www.sqlitetutorial.net/sqlite-sample-database/)。SQLite 是易于配置和使用的轻量级数据库。这里将加载 `chinook` 示例库，它模拟了一家数字媒体商店。

为方便使用，我们将数据库文件（`Chinook.db`）托管在公开的 GCS 存储桶中。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import fs from "node:fs/promises";
import path from "node:path";

const url =
  "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
const localPath = path.resolve("Chinook.db");

async function resolveDbPath() {
  try {
    await fs.access(localPath);
    return localPath;
  } catch {
    // Chinook.db not present locally; download it.
  }
  const resp = await fetch(url);
  if (!resp.ok)
    throw new Error(`Failed to download DB. Status code: ${resp.status}`);
  const buf = Buffer.from(await resp.arrayBuffer());
  await fs.writeFile(localPath, buf);
  return localPath;
}
```

**3. 添加与数据库交互的工具**

> [!WARNING]
>
> 下列数据库工具是为演示而编写的最简封装，没有安全保障，也不适合用于生产环境。执行模型生成的 SQL 前，请限制数据库权限，并加入适合自身应用的校验。

这里将使用 `sqlite3` 库查询数据库并获取表结构：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import sqlite3 from "sqlite3";

// Below are minimal tools for demonstration purposes.
async function runQuery(query: string): Promise<any[]> {
  const dbPath = await resolveDbPath();
  const db = new sqlite3.Database(dbPath);
  return new Promise((resolve, reject) => {
    db.all(query, [], (err, rows) => {
      db.close();
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function getSchema() {
  const tables = await runQuery(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
  );
  return tables.map((row) => row.sql).join("\n\n");
}
```

**4. 创建智能体**

执行命令前，用下方的 `sanitizeSqlQuery` 检查大语言模型生成的命令。原文将这个检查函数称为 `_safe_sql`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const DENY_RE =
  /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;

function sanitizeSqlQuery(q) {
  let query = String(q ?? "").trim();

  // block multiple statements (allow one optional trailing ;)
  const semis = [...query].filter((c) => c === ";").length;
  if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
    throw new Error("multiple statements are not allowed.");
  }
  query = query.replace(/;+\s*$/g, "").trim();

  // read-only gate
  if (!query.toLowerCase().startsWith("select")) {
    throw new Error("Only SELECT statements are allowed");
  }
  if (DENY_RE.test(query)) {
    throw new Error("DML/DDL detected. Only read-only queries are permitted.");
  }

  // append LIMIT only if not already present
  if (!HAS_LIMIT_TAIL_RE.test(query)) {
    query += " LIMIT 5";
  }
  return query;
}
```

再使用 `execute_sql` 工具执行命令：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import * as z from "zod";

const executeSql = tool(
  async ({ query }) => {
    const q = sanitizeSqlQuery(query);
    try {
      const result = await runQuery(q);
      return JSON.stringify(result, null, 2);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      throw new Error(message);
    }
  },
  {
    name: "execute_sql",
    description: "Execute a READ-ONLY SQLite SELECT query and return results.",
    schema: z.object({
      query: z.string().describe("SQLite SELECT query to execute (read-only)."),
    }),
  },
);
```

用 `createAgent` 可以用少量代码构建一个 [ReAct 智能体](https://arxiv.org/pdf/2210.03629)。智能体会理解请求并生成 SQL 命令。工具会检查命令是否安全，再尝试执行。如果有错误，工具会把错误消息返回给模型。模型随后可以根据原始请求和新的错误消息重新生成命令。这个过程可以反复进行，直到模型生成能成功执行的命令，或达到次数上限。把反馈（此处是错误消息）交给模型，让它据此修改结果，是一种很有效的做法。

为智能体提供说明清楚的系统提示词，定制其行为：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { SystemMessage } from "langchain";

const getSystemPrompt = async () =>
  new SystemMessage(`You are a careful SQLite analyst.

Authoritative schema (do not invent columns/tables):
${await getSchema()}

Rules:
- Think step-by-step.
- When you need data, call the tool \`execute_sql\` with ONE SELECT query.
- Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
- Limit to 5 rows unless user explicitly asks otherwise.
- If the tool returns 'Error:', revise the SQL and try again.
- Limit the number of attempts to 5.
- If you are not successful after 5 attempts, return a note to the user.
- Prefer explicit column lists; avoid SELECT *.
`);
```

接下来，用模型、工具和提示词创建智能体：

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

let agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
});
```

**5. 运行智能体**

让智能体处理一个示例问题，观察其行为：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
let question = "Which genre, on average, has the longest tracks?";

const stream = await agent.streamEvents(
  { messages: [{ role: "user", content: question }] },
  { version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);

const finalState = await stream.output;
```

```
human: Which genre, on average, has the longest tracks?
ai:
tool: [{"Genre":"Sci Fi & Fantasy","AvgMilliseconds":2911783.0384615385}]
ai: Sci Fi & Fantasy — average track length ≈ 48.5 minutes (about 2,911,783 ms).
```

智能体正确编写、检查并执行了查询，然后根据结果给出了最终回答。

> [!NOTE]
>
> 可通过 [LangSmith 追踪记录](https://smith.langchain.com/public/653d218b-af67-4854-95ca-6abecb9b2520/r)检查这次运行的各个方面，包括经过的步骤、调用的工具以及大语言模型见到的提示词。

**6. （可选）使用 Studio**

[Studio](https://docs.langchain.com/langsmith/studio.md) 提供客户端的对话循环和记忆功能，让你可以在聊天界面里查询数据库。可以问「这个数据库的结构是什么？」或「列出消费最高的 5 位客户的发票」。你会看到生成的 SQL 命令和执行结果。下方介绍如何开始使用。

> [accordion] 在 Studio 中运行智能体
>
> 除前文提到的包，还需要执行以下操作：
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i -g @langchain/langgraph-cli@latest
> ```
>
> 在运行目录中创建一个 `langgraph.json` 文件，内容如下：
>
> ```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {
>   "dependencies": ["."],
>   "graphs": {
>       "agent": "./sqlAgent.ts:agent",
>       "graph": "./sqlAgentLanggraph.ts:graph"
>   },
>   "env": ".env"
> }
> ```
>
> 创建 `sqlAgent.ts` 文件并写入以下内容：
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import fs from "node:fs/promises";
> import path from "node:path";
> import sqlite3 from "sqlite3";
> import { SystemMessage, createAgent, tool } from "langchain";
> import * as z from "zod";
>
> const url =
>   "https://storage.googleapis.com/benchmarks-artifacts/chinook/Chinook.db";
> const localPath = path.resolve("Chinook.db");
>
> async function resolveDbPath() {
>   try {
>     await fs.access(localPath);
>     return localPath;
>   } catch {
>     // Chinook.db not present locally; download it.
>   }
>   const resp = await fetch(url);
>   if (!resp.ok)
>     throw new Error(`Failed to download DB. Status code: ${resp.status}`);
>   const buf = Buffer.from(await resp.arrayBuffer());
>   await fs.writeFile(localPath, buf);
>   return localPath;
> }
>
> // Below are minimal tools for demonstration purposes.
> async function runQuery(query: string): Promise<Record<string, unknown>[]> {
>   const dbPath = await resolveDbPath();
>   const db = new sqlite3.Database(dbPath);
>   return new Promise((resolve, reject) => {
>     db.all(query, [], (err, rows) => {
>       db.close();
>       if (err) reject(err);
>       else resolve(rows as Record<string, unknown>[]);
>     });
>   });
> }
>
> async function getSchema() {
>   const tables = await runQuery(
>     "SELECT sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';",
>   );
>   return tables.map((row) => String(row.sql)).join("\n\n");
> }
>
> const DENY_RE =
>   /\b(INSERT|UPDATE|DELETE|ALTER|DROP|CREATE|REPLACE|TRUNCATE)\b/i;
> const HAS_LIMIT_TAIL_RE = /\blimit\b\s+\d+(\s*,\s*\d+)?\s*;?\s*$/i;
>
> function sanitizeSqlQuery(q: string) {
>   let query = String(q ?? "").trim();
>
>   const semis = [...query].filter((c) => c === ";").length;
>   if (semis > 1 || (query.endsWith(";") && query.slice(0, -1).includes(";"))) {
>     throw new Error("multiple statements are not allowed.");
>   }
>   query = query.replace(/;+\s*$/g, "").trim();
>
>   if (!query.toLowerCase().startsWith("select")) {
>     throw new Error("Only SELECT statements are allowed");
>   }
>   if (DENY_RE.test(query)) {
>     throw new Error("DML/DDL detected. Only read-only queries are permitted.");
>   }
>
>   if (!HAS_LIMIT_TAIL_RE.test(query)) {
>     query += " LIMIT 5";
>   }
>   return query;
> }
>
> const executeSql = tool(
>   async ({ query }) => {
>     const q = sanitizeSqlQuery(query);
>     try {
>       const result = await runQuery(q);
>       return JSON.stringify(result, null, 2);
>     } catch (e) {
>       const message = e instanceof Error ? e.message : String(e);
>       throw new Error(message);
>     }
>   },
>   {
>     name: "execute_sql",
>     description: "Execute a READ-ONLY SQLite SELECT query and return results.",
>     schema: z.object({
>       query: z.string().describe("SQLite SELECT query to execute (read-only)."),
>     }),
>   },
> );
>
> const getSystemPrompt = async () =>
>   new SystemMessage(`You are a careful SQLite analyst.
>
> Authoritative schema (do not invent columns/tables):
> ${await getSchema()}
>
> Rules:
> - Think step-by-step.
> - When you need data, call the tool \`execute_sql\` with ONE SELECT query.
> - Read-only; no INSERT/UPDATE/DELETE/ALTER/DROP/CREATE/REPLACE/TRUNCATE.
> - Limit to 5 rows unless user explicitly asks otherwise.
> - If the tool returns 'Error:', revise the SQL and try again.
> - Limit the number of attempts to 5.
> - If you are not successful after 5 attempts, return a note to the user.
> - Prefer explicit column lists; avoid SELECT *.
> `);
>
> export const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [executeSql],
>   systemPrompt: await getSystemPrompt(),
> });
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/4c402950-3011-41b5-9f3d-3979dccca9d3/r)
> >
> > 打开此示例在 LangSmith 上的公开运行记录。

**7. 实现人工审核**

在执行前审核智能体生成的 SQL 查询，有助于发现意外操作或低效查询。

LangChain 智能体支持内置的[人工介入中间件](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)，可对智能体的工具调用进行监督。下面配置智能体，使其在调用 `execute_sql` 工具时暂停，等待人工审核：

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [executeSql],
  systemPrompt: await getSystemPrompt(),
  middleware: [
    // [!code highlight]
    humanInTheLoopMiddleware({
      // [!code highlight]
      interruptOn: {
        execute_sql: true, // [!code highlight]
      },
      descriptionPrefix: "Tool execution pending approval", // [!code highlight]
    }),
  ], // [!code highlight]
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

> [!NOTE]
>
> 我们为智能体添加了[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)，让执行能够暂停和恢复。相关细节和可用的中间件配置见[人工介入指南](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)。

运行智能体时，它会在调用 `execute_sql` 工具前暂停，等待审核：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
question = "Which genre, on average, has the longest tracks?";
const config = { configurable: { thread_id: "1" } }; // [!code highlight]

const hitlStream = await agent.streamEvents(
  { messages: [{ role: "user", content: question }] },
  { ...config, version: "v3" }, // [!code highlight]
);
await Promise.all([
  (async () => {
    for await (const message of hitlStream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of hitlStream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
    }
  })(),
]);
if (hitlStream.interrupted) {
  // [!code highlight]
  console.log("INTERRUPTED:"); // [!code highlight]
  for (const interrupt of hitlStream.interrupts) {
    // [!code highlight]
    for (const request of interrupt.payload.actionRequests) {
      // [!code highlight]
      console.log(request.description); // [!code highlight]
    }
  }
}
```

```
...

INTERRUPTED:
Tool execution pending approval

Tool: execute_sql
Args: {'query': 'SELECT g.Name AS Genre, AVG(t.Milliseconds) AS AvgTrackLength FROM Track t JOIN Genre g ON t.GenreId = g.GenreId GROUP BY g.Name ORDER BY AvgTrackLength DESC LIMIT 1;'}
```

使用 [Command](https://docs.langchain.com/oss/javascript/langgraph/graph-api-send-command.md#combine-control-flow-and-state-updates-with-command) 可以恢复执行。本例中，我们会批准这条查询：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Command } from "@langchain/langgraph"; // [!code highlight]

const resumeStream = await agent.streamEvents(
  new Command({ resume: { decisions: [{ type: "approve" }] } }), // [!code highlight]
  { ...config, version: "v3" },
);
await Promise.all([
  (async () => {
    for await (const message of resumeStream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of resumeStream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
    }
  })(),
]);
if (resumeStream.interrupted) {
  console.log("INTERRUPTED:");
  for (const interrupt of resumeStream.interrupts) {
    for (const request of interrupt.payload.actionRequests) {
      console.log(request.description);
    }
  }
}
```

```
================================== Ai Message ==================================
Tool Calls:
  execute_sql (call_7oz86Epg7lYRqi9rQHbZPS1U)
 Call ID: call_7oz86Epg7lYRqi9rQHbZPS1U
  Args:
    query: SELECT Genre.Name, AVG(Track.Milliseconds) AS AvgDuration FROM Track JOIN Genre ON Track.GenreId = Genre.GenreId GROUP BY Genre.Name ORDER BY AvgDuration DESC LIMIT 5;
================================= Tool Message =================================
Name: execute_sql

[('Sci Fi & Fantasy', 2911783.0384615385), ('Science Fiction', 2625549.076923077), ('Drama', 2575283.78125), ('TV Shows', 2145041.0215053763), ('Comedy', 1585263.705882353)]
================================== Ai Message ==================================

The genre with the longest average track length is "Sci Fi & Fantasy" with an average duration of about 2,911,783 milliseconds, followed by "Science Fiction" and "Drama."
```

更多细节见[人工介入指南](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)。

## 后续步骤 {#next-steps}

如果需要更深入的定制，可参阅[直接使用 LangGraph 原语构建 SQL 智能体的教程](https://docs.langchain.com/oss/javascript/langgraph/sql-agent.md)。

***

将[这些文档](https://docs.langchain.com/use-these-docs.md)通过 MCP 接入你常用的智能体，即可实时查阅。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/sql-agent.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
