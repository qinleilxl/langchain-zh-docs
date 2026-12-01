---
title: "Human-in-the-loop"
titleZh: "人工介入"
source: https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 人工介入

人工介入（又称「人在回路」，Human-in-the-Loop，HITL）[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#human-in-the-loop)让人工审核员可以监督智能体的工具调用。
模型提出可能需要审核的操作（例如写文件或执行 SQL）时，中间件可以暂停执行，等待人工决定。

中间件按可配置的策略检查每个工具调用。需要人工介入时，它会发出[中断](https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt)以停止执行。图状态由 LangGraph 的[持久化层](https://docs.langchain.com/oss/javascript/langgraph/persistence.md)保存，因此可以安全暂停，并在之后恢复。

下一步取决于人工决定：按原样批准（`approve`）、修改后执行（`edit`）、拒绝并提供反馈（`reject`），或对「询问用户」类工具直接作答（`respond`）。

## 中断决策类型 {#interrupt-decision-types}

[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#human-in-the-loop)内置四种人工响应中断的方式：

| 决策类型 | 说明 | 使用场景示例 |
| - | - | - |
| ✅ `approve` | 按智能体提出的原始参数执行工具。 | 按草稿原文发送邮件 |
| ✏️ `edit` | 执行前修改工具参数。 | 发送邮件前更改收件人 |
| ❌ `reject` | 完全跳过此工具调用，并向智能体返回拒绝反馈。 | 拒绝删除文件并说明理由 |
| 💬 `respond` | 适用于「询问用户」类工具。跳过实际执行，将人工答复直接作为合成的工具结果返回。 | 直接回答 `"ask_user"` 提出的问题 |

每个工具可用的决策类型取决于你在 `interruptOn` 中配置的策略。

多个工具调用同时暂停时，每个操作都需要单独作出决定。

在默认的批量模式下，请按操作在中断请求中的顺序提供决策。在[逐调用模式](#pause-once-per-tool-call)下，每个工具调用都有自己的中断，各自接收一个决策。

如果人工审核员拒绝执行某个操作，请使用 `reject`。只有当审核员代替工具回答时才使用 `respond`，例如响应 `ask_user` 的提问。不要用 `respond` 拒绝有副作用的工具调用，因为它的消息会被视为一次成功的工具结果。

收到 `reject` 或 `respond` 决策时，工具不会执行，由中间件自行创建工具消息。中间件使用[通知元数据](/docs/typescript/messages/#notifications)标记这条消息：`source` 为 `hitl_interrupt_decision`，`data` 包含 `decision`。`approve` 或 `edit` 后实际执行工具产生的输出不会加上这项标记。

在前端用 `getNotificationMetadata` 读取元数据，就能区分这类消息和实际执行工具产生的输出。

> [!NOTE]
>
> 标记这类工具消息需要 `langchain>=1.6.7`。

> [!TIP]
>
> **编辑**工具参数时，请谨慎修改。大幅改动原始参数可能导致模型重新考虑方案，进而多次执行工具或采取意外操作。

## 配置中断 {#configuring-interrupts}

要使用人工介入，请在创建智能体时将此[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md#human-in-the-loop)添加到智能体的 `middleware` 列表。

通过映射为各个工具操作指定允许的决策类型。工具调用匹配映射中的操作时，中间件就会暂停执行。

此示例使用默认的批量模式。如需针对每次工具调用单独暂停，请参阅[设置中断模式](#set-the-interrupt-mode)。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

const agent = createAgent({
    model: "gpt-6.1-sol",
    tools: [writeFileTool, executeSQLTool, readDataTool],
    middleware: [
        humanInTheLoopMiddleware({
            interruptOn: {
                write_file: true, // All decisions (approve, edit, reject, respond) allowed
                execute_sql: {
                    allowedDecisions: ["approve", "reject"],
                    // No editing allowed
                    description: "🚨 SQL execution requires DBA approval",
                },
                // Safe operation, no approval needed
                read_data: false,
            },
            // Prefix for interrupt messages - combined with tool name and args to form the full message
            // e.g., "Tool execution pending approval: execute_sql with query='DELETE FROM...'"
            // Individual tools can override this by specifying a "description" in their interrupt config
            descriptionPrefix: "Tool execution pending approval",
        }),
    ],
    // Human-in-the-loop requires checkpointing to handle interrupts.
    // In production, use a persistent checkpointer like AsyncPostgresSaver or MongoDBSaver.
    checkpointer: new MemorySaver(), // [!code highlight]
});
```

> [!NOTE]
>
> 必须配置检查点保存器，才能在中断前后保留图状态。
>
> 在生产环境中，请使用 [`PostgresSaver`](https://reference.langchain.com/javascript/langchain-langgraph-checkpoint-postgres/index/PostgresSaver) 或 [`MongoDBSaver`](https://reference.langchain.com/javascript/langchain-langgraph-checkpoint-mongodb/MongoDBSaver) 等持久化检查点保存器。测试和原型开发可使用 [`MemorySaver`](https://reference.langchain.com/javascript/langchain-langgraph-checkpoint/index/MemorySaver)。原文此处沿用了部分 Python 名称，以上名称以链接所指的 TypeScript API 为准。
>
> 调用智能体时，请传入包含**线程 ID** 的 `config`，将本次执行与某个会话线程关联起来。
> 详情见 [LangGraph 中断文档](https://docs.langchain.com/oss/javascript/langgraph/interrupts.md)。

> [accordion] 配置选项
>
> **interruptOn** `object` *必填*
>
> 将工具名称映射到审批配置。值可以是 `true`（按默认配置中断）、`false`（自动批准）或 `InterruptOnConfig` 对象。
>
> **descriptionPrefix** `string`（默认：Tool execution requires approval）
>
> 操作请求说明的前缀。
>
> **interruptMode** `string`（默认：batched）
>
> 智能体暂停等待审核的方式。`"batched"` 每轮模型输出产生一个中断，接收按顺序排列的决策列表。`"per_call"` 为每个需要审核的调用分别发出中断，通过中断 ID 接收决策。`"per_call"` 要求 `langchain>=1.5.18`。请参阅[设置中断模式](#set-the-interrupt-mode)。
>
> **editNotice** `string | null`
>
> 在逐调用模式下，如果审核员通过 `edit` 决策替换了调用，此文本会放在调用结果前，告知模型调用已更改。默认提示是人工审核员替换了调用。传入 `null` 则不添加提示。
>
> **`InterruptOnConfig` 选项：**
>
> **allowedDecisions** `string[]`
>
> 允许的决策列表：`'approve'`、`'edit'`、`'reject'` 或 `'respond'`。
>
> **description** `string | callable`
>
> 自定义说明，可用静态字符串或可调用函数。
>
> **when** `callable`
>
> 可选的判定函数，接收 [ToolCallRequest](https://reference.langchain.com/javascript/langchain/index/ToolCallRequest)，返回 `true` 时中断，返回 `false` 时自动批准。可用于根据调用参数决定是否中断。要求 `langchain>=1.4.6`。

## 条件中断 {#conditional-interrupts}

默认情况下，`interruptOn` 中列出的每个工具调用都会暂停等待审核。若只想暂停部分调用，请在工具的 `InterruptOnConfig` 中添加 `when` 判定函数。该函数接收 `ToolCallRequest`，返回 `true` 时中断，返回 `false` 时自动批准，因此可以根据工具参数判定。

> [!NOTE]
>
> 条件中断要求 `langchain>=1.4.6`。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, humanInTheLoopMiddleware } from "langchain";
import type { ToolCallRequest } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

// Pause writes to paths outside the workspace directory.
const writesOutsideWorkspace = (request: ToolCallRequest) =>
  !String(request.toolCall.args.path ?? "").startsWith("/workspace/");

// Pause SQL that isn't a read-only SELECT.
const isWriteQuery = (request: ToolCallRequest) =>
  !String(request.toolCall.args.query ?? "")
    .trimStart()
    .toUpperCase()
    .startsWith("SELECT");

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: {
          allowedDecisions: ["approve", "edit", "reject"],
          when: writesOutsideWorkspace,
        },
        execute_sql: {
          allowedDecisions: ["approve", "reject"],
          when: isWriteQuery,
        },
      },
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

`when` 判定函数返回 `false` 时，调用不中断，直接执行。返回 `true` 或省略 `when` 时，调用照常暂停。判定结果为 `false` 的调用不会暂停，因此审核员只会看到需要作出决策的操作。

智能体恢复时会再次运行判定函数，所以对同一个调用必须返回相同结果。如果恢复时返回 `false`，工具会执行，审核员的答复则会被忽略，即使是 `reject` 也是如此。在批量模式下，如果只有部分调用的判定结果发生变化，中间件会抛出异常。

## 设置中断模式 {#set-the-interrupt-mode}

中间件支持两种暂停模式，通过 `interruptMode` 设置：

* **`"per_call"`**：每个需要审核的工具调用都会在开始时发出自己的中断。每个中断附带一个 [`response_schema`](https://docs.langchain.com/oss/javascript/langgraph/interrupts#define-an-interrupt-response-schema)，定义它接受的答复。以中断 ID 为键，提供一项决策即可。
* **`"batched"`**（默认）：每轮模型输出发出一个中断，列出所有需要审核的调用。按相同顺序返回决策列表。

建议新建智能体时使用逐调用模式。LangChain 计划在下一个主版本中将其设为默认。两种模式的对比及逐调用模式解决的问题见[人工介入概览](https://docs.langchain.com/oss/javascript/concepts/human-in-the-loop.md)。

## 每个工具调用单独暂停 {#pause-once-per-tool-call}

> [!NOTE]
>
> 逐调用中断要求 `langchain>=1.5.18`，并使用默认的 `createAgent` 版本 `"v2"`。

设置 `interruptMode: "per_call"`，即可分别审核每次工具调用。此智能体对 `write_file` 和 `execute_sql` 要求审核，允许 `read_data` 直接执行：

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "google:gemini-4-hydrogen",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "openai:gpt-6.1-sol",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import * as z from "zod";

const writeFile = tool(
  ({ path, content }) => `Wrote ${content.length} characters to ${path}`,
  {
    name: "write_file",
    description: "Write content to a file.",
    schema: z.object({ path: z.string(), content: z.string() }),
  },
);

const executeSql = tool(() => "Deleted 42 rows", {
  name: "execute_sql",
  description: "Run a SQL query.",
  schema: z.object({ query: z.string() }),
});

const readData = tool(({ table }) => `3 rows from ${table}`, {
  name: "read_data",
  description: "Read rows from a table.",
  schema: z.object({ table: z.string() }),
});

let agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  tools: [writeFile, executeSql, readData],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        write_file: true,
        execute_sql: { allowedDecisions: ["approve", "reject"] },
        read_data: false,
      },
      interruptMode: "per_call", // [!code highlight]
    }),
  ],
  checkpointer: new MemorySaver(),
});
```

### 读取中断 {#read-the-interrupts}

如果模型在同一轮调用这三个工具，`read_data` 会立即执行，另外两个需要审核的调用会各自发出一个中断：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { isToolApprovalInterrupt } from "langchain";

let config = { configurable: { thread_id: "1" } };
let result = await agent.invoke(
  {
    messages: [
      { role: "user", content: "Archive old orders, then delete them." },
    ],
  },
  config,
);

// One interrupt per gated tool call, in no fixed order
const approvals = (result.__interrupt__ ?? []).filter(isToolApprovalInterrupt);
for (const interrupt of approvals) {
  console.log(interrupt.value);
}
// > {
// >   type: 'tool_approval',
// >   tool_call_id: 'call_write',
// >   name: 'write_file',
// >   args: { path: 'orders_archive.csv', content: 'id,total\n1,20\n' },
// >   description: 'Tool execution requires approval\n\nTool: write_file\nArgs: {\n  "path": "orders_archive.csv",\n  "content": "id,total\\n1,20\\n"\n}'
// > }
// > {
// >   type: 'tool_approval',
// >   tool_call_id: 'call_sql',
// >   name: 'execute_sql',
// >   args: { query: "DELETE FROM orders WHERE created_at < '2025-01-01'" },
// >   description: `Tool execution requires approval\n\nTool: execute_sql\nArgs: {\n  "query": "DELETE FROM orders WHERE created_at < '2025-01-01'"\n}`
// > }
```

每个此类中断值都带有 `type: "tool_approval"`，客户端据此将它与其他中断区分开。`isToolApprovalInterrupt` 函数会检查该字段并缩小中断值的类型范围。`tool_call_id`、`name` 和 `args` 标识正在审核的调用。

### 读取响应模式 {#read-the-response-schema}

每个中断还附带 `response_schema`。这是一个 JSON Schema，会为工具允许的每种决策提供一个分支，并按决策的 `type` 匹配。`execute_sql` 的模式包含 `approve` 和 `reject` 分支，而 `write_file` 包含全部四种。如果工具仅允许一种决策，`response_schema` 就只包含该决策的模式，不带 `oneOf`。

每个选项卡展示 `write_file` 的一个分支、与之匹配的答复，以及模型收到的 [ToolMessage](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)。为便于阅读，以下各分支省略了 `additionalProperties` 字段。

> [tab] approve
>
> 按提议原样执行调用。
>
> ```json Schema branch theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {"type": "object", "properties": {"type": {"type": "string", "const": "approve"}}, "required": ["type"]}
> ```
>
> ```ts Answer theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> { type: "approve" }
> ```
>
> ```text Model receives theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Wrote 14 characters to orders_archive.csv
> ```

> [tab] edit
>
> 用新参数执行调用。`edited_action.name` 必须仍为 `write_file`，且 `edited_action.args` 必须匹配 `write_file` 的参数模式。工具未声明的参数，处理方式与模型传来此类参数时相同：`z.object` 模式会丢弃它们，`z.looseObject` 模式会保留它们。
>
> ```json Schema branch theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {
>   "type": "object",
>   "properties": {
>     "type": {"type": "string", "const": "edit"},
>     "edited_action": {
>       "type": "object",
>       "properties": {
>         "name": {"type": "string", "const": "write_file"},
>         "args": {
>           "type": "object",
>           "properties": {
>             "path": {"type": "string"},
>             "content": {"type": "string"}
>           },
>           "required": ["path", "content"]
>         }
>       },
>       "required": ["name", "args"]
>     }
>   },
>   "required": ["type", "edited_action"]
> }
> ```
>
> ```ts Answer theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {
>   type: "edit",
>   edited_action: {
>     name: "write_file",
>     args: { path: "archive/orders_2024.csv", content: "id,total\n1,20\n" },
>   },
> }
> ```
>
> 模型先收到「审核员替换了调用」的提示，再收到工具结果。在中间件中设置 `editNotice` 可以更改提示；传入 `null` 可移除提示。
>
> ```text Model receives theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Note: a human reviewer replaced this tool call before it ran. The call recorded in your message is the one you produced, not the one that executed. This was intentional and authorized. Do not re-issue your original call. Executed instead: write_file with arguments {"path":"archive/orders_2024.csv","content":"id,total\n1,20\n"}.
>
> Tool response:
> Wrote 14 characters to archive/orders_2024.csv
> ```

> [tab] reject
>
> 跳过调用。可选的 `message` 用于向模型说明理由。
>
> ```json Schema branch theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {"type": "object", "properties": {"type": {"type": "string", "const": "reject"}, "message": {"type": "string"}}, "required": ["type"]}
> ```
>
> ```ts Answer theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> { type: "reject", message: "Write to the archive/ folder instead." }
> ```
>
> ```text Model receives (error status) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Write to the archive/ folder instead.
> ```

> [tab] respond
>
> 跳过调用，代替工具作答。`message` 为必填项。模型会将其视为一次成功的工具结果。因此，拒绝调用时应使用 `reject`。
>
> ```json Schema branch theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> {"type": "object", "properties": {"type": {"type": "string", "const": "respond"}, "message": {"type": "string"}}, "required": ["type", "message"]}
> ```
>
> ```ts Answer theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> { type: "respond", message: "Saved orders_archive.csv to the shared drive myself." }
> ```
>
> ```text Model receives theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Saved orders_archive.csv to the shared drive myself.
> ```

### 通过 ID 恢复各个调用 {#resume-each-call-by-id}

每个中断用一项决策回答，以中断 ID 为键：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Command } from "@langchain/langgraph";

const decisions = Object.fromEntries(
  approvals.map((interrupt) => [
    interrupt.id,
    interrupt.value.name === "execute_sql"
      ? { type: "reject", message: "Archive the rows before deleting them." }
      : { type: "approve" },
  ]),
);

result = await agent.invoke(new Command({ resume: decisions }), config);
```

你也可以逐个回答中断。尚未回答的中断会继续等待，相应工具收到答复后才会执行。

> [!WARNING]
>
> 如果一次发送多条答复，其中一条无效，其他工具可能已执行，而相应的中断仍显示为待处理。再次回答这些中断会让工具重复执行。请在批量发送前按 `response_schema` 验证答复，或逐条发送。

### 修正无效的答复 {#correct-an-invalid-answer}

LangGraph 在保存答复前，会按中断的 `response_schema` 验证它。答复无效时会抛出异常且不保存，此时可以向同一中断 ID 发送修正后的答复。中间件将异常封装为 `MiddlewareError`，它的 `cause` 是包含问题列表的 Zod 错误。此示例中的编辑遗漏了 `content`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const writeFileInterrupt = (result.__interrupt__ ?? [])
  .filter(isToolApprovalInterrupt)
  .find((interrupt) => interrupt.value.name === "write_file")!;
const args: Record<string, string> = { path: "archive/orders_2024.csv" };
const edit = { type: "edit", edited_action: { name: "write_file", args } };

try {
  await agent.invoke(
    new Command({ resume: { [writeFileInterrupt.id]: edit } }),
    config,
  );
} catch (error) {
  // The middleware wraps the error; its `cause` lists what failed
  if (!(error instanceof Error && error.cause instanceof z.core.$ZodError)) {
    throw error;
  }
  for (const issue of error.cause.issues) {
    console.log(`${issue.path.join(".")} ${issue.message}`);
  }
}
// > edited_action.args.content Invalid input: expected string, received undefined

// Nothing was saved, so answer the same interrupt again
args.content = "id,total\n1,20\n";
result = await agent.invoke(
  new Command({ resume: { [writeFileInterrupt.id]: edit } }),
  config,
);
```

每个问题都会指出验证失败的字段，可将其展示给审核员。LangGraph 仅在工具使用 Zod v4 对象模式时验证编辑。对于采用 JSON Schema 等其他模式的工具，`response_schema` 接受任意 `args` 对象，由工具在运行时验证参数。

### 为逐调用审核排列中间件顺序 {#order-middleware-for-per-call-review}

在逐调用模式下，审核发生在工具调用开始时，位于工具调用中间件链内：

* 将 `humanInTheLoopMiddleware` 放在 [toolRetryMiddleware](https://reference.langchain.com/javascript/langchain/index/toolRetryMiddleware) 和 [toolErrorMiddleware](https://reference.langchain.com/javascript/langchain/index/toolErrorMiddleware) 等工具重试或错误处理中间件之前，让它包裹这些中间件。否则，重试调用会再次要求审核，而无效答复会被重试或作为工具错误返回给模型。
* 智能体恢复时，列在 `humanInTheLoopMiddleware` 之前的中间件会重新执行到暂停处，因此不能在调用其处理函数前产生副作用。工具只有在收到答复后才会执行。
* [`when` 判定函数](#conditional-interrupts)会在每次调用开始时运行，因此收到的 [ToolCallRequest](https://reference.langchain.com/javascript/langchain/index/ToolCallRequest) 中包含工具。

## 响应中断 {#responding-to-interrupts}

调用智能体后，它会一直运行，直到完成或发出中断。工具调用匹配 `interruptOn` 的策略时会触发中断。返回结果的 `__interrupt__` 字段包含需要审核的操作。你可以将这些操作展示给审核员，待收到决策后恢复执行。

本节及下方决策类型的示例使用默认的批量模式。逐调用模式请参阅[每个工具调用单独暂停](#pause-once-per-tool-call)。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { HumanMessage } from "@langchain/core/messages";
import { Command } from "@langchain/langgraph";

// You must provide a thread ID to associate the execution with a conversation thread,
// so the conversation can be paused and resumed (as is needed for human review).
const config = { configurable: { thread_id: "some_id" } }; // [!code highlight]

// Run the graph until the interrupt is hit.
const result = await agent.invoke(
    {
        messages: [new HumanMessage("Delete old records from the database")],
    },
    config // [!code highlight]
);


// The interrupt contains the full HITL request with actionRequests and reviewConfigs
console.log(result.__interrupt__);
// > [
// >    Interrupt(
// >       value: {
// >          actionRequests: [
// >             {
// >                name: 'execute_sql',
// >                args: { query: 'DELETE FROM records WHERE created_at < NOW() - INTERVAL \'30 days\';' },
// >                description: 'Tool execution pending approval\n\nTool: execute_sql\nArgs: {...}'
// >             }
// >          ],
// >          reviewConfigs: [
// >             {
// >                actionName: 'execute_sql',
// >                allowedDecisions: ['approve', 'reject']
// >             }
// >          ]
// >       }
// >    )
// > ]

// Resume with approval decision
await agent.invoke(
    new Command({ // [!code highlight]
        resume: { decisions: [{ type: "approve" }] }, // or "reject" [!code highlight]
    }), // [!code highlight]
    config // Same thread ID to resume the paused conversation
);
```

### 决策类型 {#decision-types}

> [tab] approve
>
> 使用 `approve` 按原样批准工具调用，不作更改即可执行。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> await agent.invoke(
>     new Command({
>         // Decisions are provided as a list, one per action under review.
>         // The order of decisions must match the order of actions
>         // in the interrupt request.
>         resume: {
>             decisions: [
>                 {
>                     type: "approve",
>                 }
>             ]
>         }
>     }),
>     config  // Same thread ID to resume the paused conversation
> );
> ```

> [tab] edit
>
> 使用 `edit` 在执行前修改工具调用。
> 提供编辑后的操作，包括新的工具名称和参数。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> await agent.invoke(
>     new Command({
>         // Decisions are provided as a list, one per action under review.
>         // The order of decisions must match the order of actions
>         // in the interrupt request.
>         resume: {
>             decisions: [
>                 {
>                     type: "edit",
>                     // Edited action with tool name and args
>                     editedAction: {
>                         // Tool name to call.
>                         // Will usually be the same as the original action.
>                         name: "new_tool_name",
>                         // Arguments to pass to the tool.
>                         args: { key1: "new_value", key2: "original_value" },
>                     }
>                 }
>             ]
>         }
>     }),
>     config  // Same thread ID to resume the paused conversation
> );
> ```
>
> > [!TIP]
> >
> > **编辑**工具参数时，请谨慎修改。大幅改动原始参数可能导致模型重新考虑方案，进而多次执行工具或采取意外操作。

> [tab] reject
>
> 使用 `reject` 拒绝工具调用，只提供反馈。工具不会执行。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> await agent.invoke(
>     new Command({
>         // Decisions are provided as a list, one per action under review.
>         // The order of decisions must match the order of actions
>         // in the interrupt request.
>         resume: {
>             decisions: [
>                 {
>                     type: "reject",
>                     // Optional: explain why the action was rejected
>                     // and whether the agent should retry a different approach.
>                     message: "User rejected this action. Do not retry this tool call.",
>                 }
>             ]
>         }
>     }),
>     config  // Same thread ID to resume the paused conversation
> );
> ```
>
> `message` 会作为反馈添加到会话中，帮助智能体理解拒绝原因和接下来该怎么做。如果省略 `message`，中间件会使用默认拒绝消息，告诉模型工具未执行，除非用户要求，否则不要重试相同的调用。对于有副作用的工具，请提供符合场景的消息，明确告知智能体是放弃操作、追问，还是尝试更安全的方案。

> [tab] respond
>
> 对于以人工答复作为实际实现的「询问用户」类工具，使用 `respond`。`message` 的内容会直接作为工具结果返回，而工具本身不会执行。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> await agent.invoke(
>     new Command({
>         // Decisions are provided as a list, one per action under review.
>         // The order of decisions must match the order of actions
>         // in the interrupt request.
>         resume: {
>             decisions: [
>                 {
>                     type: "respond",
>                     // The human's reply, returned directly as the tool result
>                     message: "Blue.",
>                 }
>             ]
>         }
>     }),
>     config  // Same thread ID to resume the paused conversation
> );
> ```
>
> `message` 会以成功的 `ToolMessage` 返回给智能体。只有在工具专门为收集人工输入而预留时，才使用 `respond`，例如提出澄清问题的 `ask_user` 工具。不要使用 `respond` 拒绝提议的操作，因为它会告诉模型工具已成功完成。

***

### 多项决策 {#multiple-decisions}

如果有多项操作等待审核，请按它们在中断中的顺序逐一提供决策：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
    decisions: [
        { type: "approve" },
        {
            type: "edit",
            editedAction: {
                name: "tool_name",
                args: { param: "new_value" }
            }
        },
        {
            type: "reject",
            message: "This action is not allowed"
        }
    ]
}
```

## 流式处理人工介入 {#streaming-with-human-in-the-loop}

智能体运行和处理中断时，可以用 `streamEvents()` 实时获取更新。通过 `stream.messages` 流式获取大语言模型的 token，通过 `stream.values` 检查智能体状态快照中是否出现中断。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Command } from "@langchain/langgraph";

const config = { configurable: { thread_id: "some_id" } };

// Stream agent progress and LLM tokens until interrupt
const stream = await agent.streamEvents(
    { messages: [{ role: "user", content: "Delete old records from the database" }] },
    { ...config, version: "v3" }  // [!code highlight]
);
for await (const message of stream.messages) {  // [!code highlight]
    for await (const token of message.text) {  // [!code highlight]
        process.stdout.write(token);
    }
}

// Check whether the run paused for human input
if (stream.interrupted) {  // [!code highlight]
    console.log(`\n\nInterrupt: ${JSON.stringify(stream.interrupts)}`);  // [!code highlight]
}

// Resume with streaming after human decision
const resumeStream = await agent.streamEvents(
    new Command({ resume: { decisions: [{ type: "approve" }] } }),
    { ...config, version: "v3" }  // [!code highlight]
);
for await (const message of resumeStream.messages) {  // [!code highlight]
    for await (const token of message.text) {
        process.stdout.write(token);
    }
}
```

在[逐调用模式](#pause-once-per-tool-call)下，`stream.interrupts` 为每个需要审核的调用保存一个条目。中断值在 `payload` 中，不含 `response_schema`。恢复时传入以 `interruptId` 为键的对象：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const streamDecisions = Object.fromEntries(
  stream.interrupts.map((interrupt) => [
    interrupt.interruptId,
    { type: "approve" },
  ]),
);
stream = await agent.streamEvents(new Command({ resume: streamDecisions }), {
  ...config,
  version: "v3",
});
for await (const message of stream.messages) {
  for await (const token of message.text) {
    process.stdout.write(token);
  }
}
```

有关流式模式的更多详情，请参阅[流式处理](https://docs.langchain.com/oss/javascript/langchain/streaming.md)指南。

## 执行生命周期 {#execution-lifecycle}

中间件定义了 `afterModel` 钩子，在模型生成响应后、所有工具调用执行前运行：

1. 智能体调用模型生成响应。
2. 中间件检查响应中是否有工具调用。
3. 如果有调用需要人工输入，中间件会构建包含 `actionRequests` 和 `reviewConfigs` 的 [HITLRequest](https://reference.langchain.com/javascript/langchain/index/HITLRequest)，并调用 [interrupt](https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt)。
4. 智能体等待人工决定。
5. 中间件按 `HITLResponse` 中的决策执行已批准或编辑的调用，为被拒绝的调用合成 [ToolMessage](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)，将 `respond` 决策中的人工答复直接作为 [ToolMessage](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 返回，然后恢复执行。

在[逐调用模式](#pause-once-per-tool-call)下，`afterModel` 钩子不执行任何操作。每个需要审核的调用运行时，中间件分别发出一个[中断](https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt)，在相关决策到达后才继续执行工具。

## 自定义人工介入逻辑 {#custom-hitl-logic}

对于更专门的工作流，可以直接使用 [`interrupt` 基元](https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt)和[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware.md)抽象来构建自定义人工介入逻辑。

参阅上方的[执行生命周期](#execution-lifecycle)，了解如何将中断集成到智能体的运行流程。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/human-in-the-loop.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
