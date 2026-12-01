---
title: "Long-term memory"
titleZh: "长期记忆"
descriptionZh: "让 LangChain 智能体跨对话和会话保存与检索数据。"
source: https://docs.langchain.com/oss/javascript/langchain/long-term-memory
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 长期记忆

> 让 LangChain 智能体跨对话和会话保存与检索数据

长期记忆使智能体可以跨对话和会话保存、检索信息。
[短期记忆](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)仅限于单一线程，而长期记忆可以跨线程持久保存，随时取用。

长期记忆基于 [LangGraph 存储](https://docs.langchain.com/oss/javascript/langgraph/stores.md)，数据以 JSON 文档存储，并按命名空间和键组织。

## 用法 {#usage}

要为智能体添加长期记忆，请创建一个存储对象，并传给 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)：

> [tab] InMemoryStore
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [],
>   store,
> });
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [],
>   store,
> });
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore();
>
> const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [],
>   store,
> });
> ```

> [tab] PostgreSQL
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/langgraph-checkpoint-postgres
> ```
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [],
>   store,
> });
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [],
>   store,
> });
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [],
>   store,
> });
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [],
>   store,
> });
> ```

> [!NOTE]
>
> 若要了解 Redis 和 MongoDB 等其他存储后端，请查看[存储集成](https://docs.langchain.com/oss/javascript/integrations/long-term-memory.md)列表。分步说明见[用 MongoDB 实现长期记忆](https://docs.langchain.com/oss/javascript/integrations/memory/mongodb-long-term-memory)。

工具可以使用 `runtime.store` 读取和写入存储。示例见[在工具中读取长期记忆](#read-long-term-memory-in-tools)和[从工具写入长期记忆](#write-long-term-memory-from-tools)。

> [!TIP]
>
> 想深入了解语义记忆、情景记忆、程序性记忆等记忆类型，以及写入记忆的策略，请参阅[记忆概念指南](https://docs.langchain.com/oss/javascript/concepts/memory.md#long-term-memory)。

## 记忆的存储方式 {#memory-storage}

LangGraph 把长期记忆以 JSON 文档形式保存在[存储](https://docs.langchain.com/oss/javascript/langgraph/stores.md)中。

每条记忆位于自定义的 `namespace`（命名空间，类似文件夹）下，由独立的 `key`（键，类似文件名）标识。命名空间通常包含用户或组织 ID，或者其他便于组织信息的标识。

这种结构可以分层组织记忆，也可以使用内容过滤器进行跨命名空间搜索。

> [tab] InMemoryStore
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { InMemoryStore } from "@langchain/langgraph";
>
> const embed = (texts: string[]): number[][] => {
>   // Replace with an actual embedding function or LangChain embeddings object
>   return texts.map(() => [1.0, 2.0]);
> };
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production use.
> const store = new InMemoryStore({ index: { embed, dims: 2 } });
> const userId = "my-user";
> const applicationContext = "chitchat";
> const namespace = [userId, applicationContext];
>
> await store.put(namespace, "a-memory", {
>   rules: [
>     "User likes short, direct language",
>     "User only speaks English & TypeScript",
>   ],
>   "my-key": "my-value",
> });
>
> // get the "memory" by ID
> const item = await store.get(namespace, "a-memory");
>
> // search for "memories" within this namespace, filtering on content equivalence, sorted by vector similarity
> const items = await store.search(namespace, {
>   filter: { "my-key": "my-value" },
>   query: "language preferences",
> });
> ```

> [tab] PostgreSQL
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const embed = (texts: string[]): number[][] => {
>   return texts.map(() => [1.0, 2.0]);
> };
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI, {
>   index: { embed, dims: 2 },
> });
> await store.setup();
>
> const userId = "my-user";
> const applicationContext = "chitchat";
> const namespace = [userId, applicationContext];
>
> await store.put(namespace, "a-memory", {
>   rules: [
>     "User likes short, direct language",
>     "User only speaks English & TypeScript",
>   ],
>   "my-key": "my-value",
> });
>
> const item = await store.get(namespace, "a-memory");
> const items = await store.search(namespace, {
>   filter: { "my-key": "my-value" },
>   query: "language preferences",
> });
> ```

要进一步了解记忆的存储机制，请参阅[持久化](https://docs.langchain.com/oss/javascript/langgraph/stores.md)指南。

## 在工具中读取长期记忆 {#read-long-term-memory-in-tools}

> [tab] InMemoryStore
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Write sample data to the store using the put method
> await store.put(
>   ["users"], // Namespace to group related data together (users namespace for user data)
>   "user_123", // Key within the namespace (user ID as key)
>   {
>     name: "John Smith",
>     language: "English",
>   }, // Data to store for the given user
> );
>
> const getUserInfo = tool(
>   // Look up user info.
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     // Access the store - same as that provided to `createAgent`
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Retrieve data from store - returns StoreValue object with value and metadata
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [getUserInfo],
>   contextSchema,
>   // Pass store to agent - enables agent to access store when running tools
>   store,
> });
>
> // Run the agent
> const result = await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
>
> console.log(result.messages.at(-1)?.content);
>
> /**
>  * Outputs:
>  * User Information:
>  * - **Name:** John Smith
>  * - **Language:** English
>  */
> ```
>
> <Card title="查看示例追踪" href="https://smith.langchain.com/public/a91c3b68-a1a6-47e6-bfe3-1babfa602975/r" rich>
> 打开此示例的公开 LangSmith 运行记录。
> </Card>

> [tab] PostgreSQL
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { createAgent, tool, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> await store.put(["users"], "user_123", {
>   name: "John Smith",
>   language: "English",
> });
>
> const getUserInfo = tool(
>   async (_, runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     const userInfo = await runtime.store.get(["users"], userId);
>     return userInfo?.value ? JSON.stringify(userInfo.value) : "Unknown user";
>   },
>   {
>     name: "getUserInfo",
>     description: "Look up user info by userId from the store.",
>     schema: z.object({}),
>   },
> );
>
> const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [getUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "look up user information" }] },
>   { context: { userId: "user_123" } },
> );
> ```
>
> <Card title="查看示例追踪" href="https://smith.langchain.com/public/1fe07645-de57-48be-af24-f0f4b67c7cb8/r" rich>
> 打开此示例的公开 LangSmith 运行记录。
> </Card>

## 从工具写入长期记忆 {#write-long-term-memory-from-tools}

> [tab] InMemoryStore
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { InMemoryStore } from "@langchain/langgraph";
>
> // InMemoryStore saves data to an in-memory dictionary. Use a DB-backed store in production.
> const store = new InMemoryStore();
>
> const contextSchema = z.object({
>   userId: z.string(),
> });
>
> // Schema defines the structure of user information for the LLM
> const UserInfo = z.object({
>   name: z.string(),
> });
>
> // Tool that allows agent to update user information (useful for chat applications)
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) {
>       throw new Error("userId is required");
>     }
>     // Store data in the store (namespace, key, data)
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   {
>     name: "save_user_info",
>     description: "Save user info",
>     schema: UserInfo,
>   },
> );
>
> const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> // Run the agent
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   // userId passed in context to identify whose information is being updated
>   { context: { userId: "user_123" } },
> );
>
> // You can access the store directly to get the value
> const result = await store.get(["users"], "user_123");
> console.log(result?.value); // Output: { name: "John Smith" }
> ```
>
> <Card title="查看示例追踪" href="https://smith.langchain.com/public/bba88277-4988-407b-a033-3068326a96da/r" rich>
> 打开此示例的公开 LangSmith 运行记录。
> </Card>

> [tab] PostgreSQL
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import * as z from "zod";
> import { tool, createAgent, type ToolRuntime } from "langchain";
> import { PostgresStore } from "@langchain/langgraph-checkpoint-postgres/store";
>
> const DB_URI =
>   process.env.POSTGRES_URI ??
>   "postgresql://postgres:postgres@localhost:5432/postgres?sslmode=disable";
> const store = PostgresStore.fromConnString(DB_URI);
> await store.setup();
>
> const contextSchema = z.object({ userId: z.string() });
>
> const UserInfo = z.object({ name: z.string() });
>
> const saveUserInfo = tool(
>   async (
>     userInfo: z.infer<typeof UserInfo>,
>     runtime: ToolRuntime<unknown, z.infer<typeof contextSchema>>,
>   ) => {
>     const userId = runtime.context.userId;
>     if (!userId) throw new Error("userId is required");
>     await runtime.store.put(["users"], userId, userInfo);
>     return "Successfully saved user info.";
>   },
>   { name: "save_user_info", description: "Save user info", schema: UserInfo },
> );
>
> const agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [saveUserInfo],
>   contextSchema,
>   store,
> });
>
> await agent.invoke(
>   { messages: [{ role: "user", content: "My name is John Smith" }] },
>   { context: { userId: "user_123" } },
> );
>
> const result = await store.get(["users"], "user_123");
> console.log(result?.value);
> ```
>
> <Card title="查看示例追踪" href="https://smith.langchain.com/public/2e0429e5-831f-4ecc-93ca-231f8c95b52a/r" rich>
> 打开此示例的公开 LangSmith 运行记录。
> </Card>

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/long-term-memory.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
