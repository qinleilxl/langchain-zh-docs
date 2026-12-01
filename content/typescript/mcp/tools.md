---
title: "Tools"
titleZh: "MCP 工具"
source: https://docs.langchain.com/oss/javascript/langchain/mcp/tools
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# MCP 工具

> 将 MCP 工具载入 LangChain 智能体，控制工具的执行并处理服务器返回的结果和请求。

[`MCPAdapter`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter) 是连接 MCP 服务器与 LangChain 智能体的桥梁：它发现服务器公布的工具，并将其转换为标准的 LangChain 工具。把 `listTools()` 返回的工具传给 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)，用法与其他 LangChain 工具相同。

本页介绍此适配层特有的功能：识别 MCP 工具、控制工具执行、处理工具输出，以及在服务器调用期间需要输入时作出响应。可运行的工具发现及智能体配置示例见 [MCP 快速入门](https://docs.langchain.com/oss/javascript/langchain/mcp.md)。

## 在智能体中使用 MCP 工具 {#use-mcp-tools-in-an-agent}

使用 [`MCPAdapter.listTools`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter/listTools) 发现服务器的工具目录，再将返回的工具传给 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)。对智能体来说，它们和 LangChain 工具一样：模型选择工具，由 LangChain 调用工具，再将产生的 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 返回给模型。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

async function main(server: string) {
  const adapter = new MCPAdapter({
    servers: { weather: { url: server } },
  });

  try {
    // Discover the server's tools, then hand them to the agent like any other
    // LangChain tools. Keep the adapter open while the agent calls its tools.
    const tools = await adapter.listTools();
    const agent = createAgent({ model: "claude-sonnet-5", tools });

    await agent.invoke({
      messages: [{ role: "user", content: "What is the forecast for Oslo?" }],
    });
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/aa98d2c6-c2a1-4dc0-b6d1-4b7948eebcb6/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

只要智能体还可能调用工具，就请保持适配器开启，包括恢复已中断的运行时。不再使用智能体后，调用 `await adapter.close()`。

有关如何定义、绑定和使用 LangChain 工具的一般说明，请参阅[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)。有关连接多台 MCP 服务器及按服务器区分工具目录的信息，请参阅[连接](https://docs.langchain.com/oss/javascript/langchain/mcp/connections.md#multiple-servers)。

## 处理工具输出 {#handle-tool-outputs}

MCP 工具结果会转换为 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 对象，其中包含模型可读的内容、用于携带应用数据的 `artifact`，以及表示成功或失败的状态。

### 多模态内容 {#multimodal-content}

适配器会将模型可见的 MCP 内容转换为 LangChain [内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#standard-content-blocks)。例如，工具在 MCP 图像块中返回的截屏，会作为 `image` 块传给模型。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

async function accessMultimodalToolContent(serverUrl: string) {
  const adapter = new MCPAdapter({
    servers: { browser: { url: serverUrl } },
  });

  try {
    const tools = await adapter.listTools();

    const agent = createAgent({ model: "claude-sonnet-5", tools });

    const result = await agent.invoke({
      messages: [
        { role: "user", content: "Take a screenshot of the current page" },
      ],
    });

    // An MCP result arrives as LangChain content blocks. Image content
    // converts into standardized `image` blocks alongside `text`.
    for (const message of result.messages) {
      if (message.type === "tool") {
        for (const block of message.contentBlocks) { // [!code highlight]
          if (block.type === "text") { // [!code highlight]
            console.log(`Text: ${block.text}`); // [!code highlight]
          } else if (block.type === "image") { // [!code highlight]
            console.log(`Image MIME type: ${block.mimeType}`); // [!code highlight]
            console.log(`Image data: ${String(block.data).slice(0, 50)}...`); // [!code highlight]
          } // [!code highlight]
        } // [!code highlight]
      }
    }
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/f925c79f-d016-4aaa-9258-491463d15cc8/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

### 结构化内容 {#structured-content}

当工具返回结构化内容时，适配器将其作为 `artifact` 附加到 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)，不会将它并入模型可见的文本。运行智能体后，从结果中的 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 实例读取 `artifact`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent, ToolMessage } from "langchain";

async function readStructuredContent(serverUrl: string) {
  const adapter = new MCPAdapter({
    servers: { crm: { url: serverUrl } },
  });

  try {
    const tools = await adapter.listTools();
    const agent = createAgent({ model: "claude-sonnet-5", tools });
    const result = await agent.invoke({
      messages: [{ role: "user", content: "Look up user 42." }],
    });

    // The adapter stores MCP result entries in an `artifact` array.
    // Find the `mcp_structured_content` entry, then read its `data` field.
    for (const message of result.messages) {
      if (ToolMessage.isInstance(message) && Array.isArray(message.artifact)) {
        const structured = message.artifact.find(
          (entry) => entry.type === "mcp_structured_content",
        );
        if (structured) {
          console.log(`Structured content: ${JSON.stringify(structured.data)}`); // [!code highlight]
        }
      }
    }
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/9b9c15de-85bb-4c91-80b5-001a04c57213/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

`artifact` 是一个由 MCP 结果条目组成的数组。结构化内容位于 `type: "mcp_structured_content"` 的条目中，其 `data` 字段保存工具结果的 `structuredContent`。

### 错误 {#errors}

智能体调用工具时，如果服务器返回 `isError: true`，适配器会生成一条 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)，将 `status` 设为 `"error"` 并附上服务器的消息。模型可以读取错误并重试。

传输失败时，适配器会抛出异常。工具在 `createAgent` 内运行时，智能体的默认错误处理也会把这些异常转换为工具错误消息。仅凭消息的 `status` 无法区分错误来源：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent, ToolMessage } from "langchain";

async function divideByZero(serverUrl: string) {
  const adapter = new MCPAdapter({
    servers: { calculator: { url: serverUrl } },
  });

  try {
    const tools = await adapter.listTools();

    const agent = createAgent({ model: "claude-sonnet-5", tools });
    const result = await agent.invoke({
      messages: [{ role: "user", content: "What is 10 divided by 0?" }],
    });

    // A server error (isError: true) reaches the model as a failed ToolMessage,
    // so the agent can read the server's own message and recover. By default,
    // createAgent also converts transport failures into error tool messages.
    for (const message of result.messages) {
      if (ToolMessage.isInstance(message) && message.status === "error") {
        console.log(`Tool error: ${message.text}`); // [!code highlight]
      }
    }
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/d52326db-8b2d-4ece-be63-07036ee60328/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

如果用普通参数直接调用转换后的工具，当服务器返回 `isError: true` 时，工具会抛出 `ToolException`，并在 `error.result` 中附带 MCP 结果。

## 工具元数据 {#tool-metadata}

适配器将 MCP 工具注解保存在 `tool.metadata.annotations` 中：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
tool.metadata;
// {
//   annotations: {
//     destructiveHint: true,
//     readOnlyHint: false,
//   },
// }
```

`annotations` 包含服务器的 MCP 工具注解，如 `readOnlyHint` 和 `destructiveHint`。服务器可以省略注解，这时该字段可能是 `undefined`。

读取可选元数据时应处理字段缺失的情况，使其返回默认值而非报错：

此示例和[人工介入示例](#human-in-the-loop)都从 `@modelcontextprotocol/client` 导入类型，请将其添加为直接依赖项。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { DynamicStructuredTool } from "@langchain/core/tools";
import type { ToolAnnotations } from "@modelcontextprotocol/client";

/** Read the MCP destructive hint from the adapter's tool metadata. */
function isDestructive(tool: DynamicStructuredTool): boolean {
  // Use optional chaining and a default so a tool missing any field returns
  // false rather than raising.
  const annotations = tool.metadata?.annotations as ToolAnnotations | undefined;
  return annotations?.destructiveHint ?? false;
}
```

## 人工介入 {#human-in-the-loop}

读取注解后，可以根据服务器对工具的声明来决定是否需要审批，无需写死工具名称。MCP 注解负责对工具分类，LangChain 的人工介入中间件负责执行审批策略。

工具发现时，从元数据读取一次破坏性操作提示。然后为人工介入配置传入 `when` 判定函数：该函数接收每个待执行的工具调用，并返回是否需要审批：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import type { DynamicStructuredTool } from "@langchain/core/tools";
import { MemorySaver } from "@langchain/langgraph";
import { MCPAdapter } from "@langchain/mcp-adapters";
import type { ToolAnnotations } from "@modelcontextprotocol/client";
import {
  createAgent,
  humanInTheLoopMiddleware,
  type InterruptOnConfig,
  type WhenPredicate,
} from "langchain";

function isDestructive(tool: DynamicStructuredTool): boolean {
  const annotations = tool.metadata?.annotations as ToolAnnotations | undefined;
  return annotations?.destructiveHint ?? false;
}

async function gateDestructiveTools(serverUrl: string) {
  const adapter = new MCPAdapter({
    servers: { crm: { url: serverUrl } },
  });
  const tools = await adapter.listTools();

  // Read the hint once, then apply the same predicate to every tool call.
  const destructive = new Set(
    tools.filter(isDestructive).map((tool) => tool.name),
  );

  const needsApproval: WhenPredicate = (request) =>
    destructive.has(request.toolCall.name);

  const gate: InterruptOnConfig = {
    allowedDecisions: ["approve", "reject"],
    when: needsApproval,
  };
  const interruptOn = Object.fromEntries(
    tools.map((tool) => [tool.name, gate]),
  );

  const agent = createAgent({
    model: "claude-sonnet-5",
    tools,
    middleware: [humanInTheLoopMiddleware({ interruptOn })],
    checkpointer: new MemorySaver(),
  });
  return { agent, adapter };
}
```

> [!WARNING]
>
> `interruptOn` 的键必须是适配器中的工具名称，其中包含服务器前缀（如 `crm_delete_file`）。没有前缀的键不会匹配，工具将未经审批直接运行。

智能体调用需要审批的工具时，运行会暂停。批准后执行该调用；拒绝则跳过工具并告知模型：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Command } from "@langchain/langgraph";

// Approve the pending destructive call and resume.
const resumed = await agent.invoke(
  new Command({ resume: { decisions: [{ type: "approve" }] } }),
  config
);
```

判定函数也可以检查调用参数，让安全的输入直接执行，仅对有风险的输入暂停。例如，当 `delete_file` 指向受保护的路径时暂停。

通过 `request.toolCall.args` 访问参数。

将元数据分类和参数检查结合起来，只在工具类型和输入确有必要时要求审批。完整的审批流程见[人工介入](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)。

## 工具执行期间的服务器请求 {#server-requests-during-tool-execution}

大多数工具不需要在调用过程中向客户端询问信息就能完成操作。如果服务器需要输入，[`MCPAdapter`](https://reference.langchain.com/javascript/langchain-mcp-adapters/MCPAdapter) 会将[补充输入请求（elicitation）](https://modelcontextprotocol.io/specification/draft/client/elicitation)转换为 LangGraph 的 [`interrupt`](https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt)。

### 补充输入（Elicitation） {#elicitation}

[补充输入](https://modelcontextprotocol.io/specification/draft/client/elicitation)允许 MCP 服务器在工具调用过程中请求输入。适配器通过 LangGraph 中断暂停运行。应用将请求呈现给用户，再用用户的答复恢复运行。通过 Agent Server 的 MCP 端点公开的智能体暂停时，Agent Server 也会用这种方式请求输入。更多信息见[通过 MCP 实现人工介入](https://docs.langchain.com/langsmith/server-mcp-elicitation.md)。

为智能体配置[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)，并在调用和恢复时使用同一个 `thread_id`。

此示例假设预订工具只询问一个日期并暂停一次。请将示例中的日期替换为用户的答复。

通过中断补充输入需要新版 MCP 服务器，且默认开启。可以在服务器配置中设置 `elicitation: false` 退出此模式。对于旧版服务器，请改用 `mode: "legacy"` 和 `onElicitation` 处理程序。如果未配置检查点保存器，工具请求补充输入时不会暂停，而会以错误 `ToolMessage` 结束。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Command, MemorySaver } from "@langchain/langgraph";
import {
  MCPAdapter,
  createMCPElicitationResume,
  type MCPElicitationInterrupt,
} from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

async function bookWithElicitation(serverUrl: string) {
  // When a server needs input mid-call, the adapter surfaces the question
  // as a LangGraph interrupt.
  const adapter = new MCPAdapter({
    servers: { booking: { url: serverUrl } },
  });

  try {
    const tools = await adapter.listTools();
    // A checkpointer saves the interrupted run so it can resume.
    const agent = createAgent({
      model: "claude-sonnet-5",
      tools,
      checkpointer: new MemorySaver(),
    });
    const config = { configurable: { thread_id: "booking-1" } };

    const paused = await agent.invoke(
      { messages: [{ role: "user", content: "Book a table for 4." }] },
      config,
    );
    const [pending] = paused.__interrupt__!;
    const question = pending.value as MCPElicitationInterrupt;
    const [key] = Object.keys(question.requests);

    // Answers are keyed by the server's own request key.
    // Use `decline` or `cancel` to refuse the request.
    const answer = {
      action: "accept" as const,
      content: { date: "2026-09-14" },
    };
    // Address the answer to the interrupt that requested it.
    const resume = createMCPElicitationResume(pending, { [key]: answer });
    return await agent.invoke(new Command({ resume }), config);
  } finally {
    await adapter.close();
  }
}
```

> [card] [查看示例追踪](https://smith.langchain.com/public/7b4bf951-0e34-471f-aae2-092cd41980cf/r)
>
> 在 LangSmith 中查看此示例的公开运行记录。

`createMCPElicitationResume` 会将答复与发出请求的中断对应起来。响应使用服务器的请求键。请始终通过 `createMCPElicitationResume` 构建恢复值；直接传入 `{ responses }` 对象无法说明它回答的是哪一个中断。

每个中断的 `value` 都是一个 `MCPElicitationInterrupt`，其中包含 `type: "mcp_elicitation"`、`server`、`tool`（服务器上的原始工具名称，不含前缀）、`arguments`（实际使用的工具参数）和 `requests`。如果同一智能体还可能发出人工介入中断，请检查 `type`。

多个调用同时暂停时，请为每个中断提供答复。将 `createMCPElicitationResume` 返回的对象合并到同一个 `Command({ resume })` 中，例如使用 `Object.assign({}, ...paused.__interrupt__!.map((q) => createMCPElicitationResume(q, answers)))`。也可以逐次恢复，直到 `__interrupt__` 为空。如果恢复时只回答第一个中断，其他调用仍会暂停。

> [!NOTE]
>
> 恢复会从头重新执行工具。服务器请求输入前完成的工作可能再次执行。请确保这些操作可以安全重复，避免产生重复的副作用。

每条答复使用以下任一操作：

* **`accept`**：提供符合请求模式的表单 `content`，或确认已完成 URL 交互（不附带 `content`）。
* **`decline`**：拒绝提供请求的信息。
* **`cancel`**：表明用户取消了此次交互。

适配器将答复转发给服务器，由服务器决定如何结束工具调用。

只有补充输入请求可以通过这种方式响应。适配器在每次调用中只声明补充输入能力。因此，需要[采样](https://modelcontextprotocol.io/specification/2025-06-18/client/sampling)或[根目录（roots）](https://modelcontextprotocol.io/specification/2025-06-18/client/roots)的工具会因 `ToolException` 失败；`createAgent` 会将该异常作为错误 `ToolMessage` 返回模型。请参阅[采样与根目录](https://docs.langchain.com/oss/javascript/migrate/langchain-mcp-adapters.md#sampling-and-roots)。

> [!NOTE]
>
> 通过中断补充输入只适用于以 `InputRequiredResult` 返回请求的服务器。若服务器只能在旧版握手建立的会话中主动推送补充输入请求，则不能采用此方法。

## 另请参阅 {#see-also}

* [内容块](https://docs.langchain.com/oss/javascript/langchain/messages.md#standard-content-blocks)

* [工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)

* [人工介入](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)

* [MCP 补充输入规范](https://modelcontextprotocol.io/specification/draft/client/elicitation)

* [MCP 工具注解](https://modelcontextprotocol.io/specification/draft/server/tools)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/tools.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
