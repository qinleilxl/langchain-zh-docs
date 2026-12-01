---
title: "Handoffs"
titleZh: "交接"
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 交接

在**交接**架构中，行为随状态动态变化。其核心机制是让[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)更新能跨轮次保留的状态变量（如 `current_step` 或 `active_agent`），再由系统读取它来调整行为：应用不同配置（系统提示词或工具），或路由到另一个[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)。这种模式既支持不同智能体之间交接，也支持在同一个智能体内动态更改配置。

> [!TIP]
>
> **交接**（handoffs）一词由 [OpenAI](https://openai.github.io/openai-agents-python/handoffs/) 提出，指通过工具调用（如 `transfer_to_sales_agent`）在智能体或状态之间转移控制权。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
sequenceDiagram
    participant User
    participant Agent
    participant Workflow State

    User->>Agent: "My phone is broken"
    Note over Agent,Workflow State: Step: Get warranty status<br/>Tools: record_warranty_status
    Agent-->>User: "Is your device under warranty?"

    User->>Agent: "Yes, it's still under warranty"
    Agent->>Workflow State: record_warranty_status("in_warranty")
    Note over Agent,Workflow State: Step: Classify issue<br/>Tools: record_issue_type
    Agent-->>User: "Can you describe the issue?"

    User->>Agent: "The screen is cracked"
    Agent->>Workflow State: record_issue_type("hardware")
    Note over Agent,Workflow State: Step: Provide resolution<br/>Tools: provide_solution, escalate_to_human
    Agent-->>User: "Here's the warranty repair process..."
```

## 主要特点 {#key-characteristics}

* 状态驱动行为：行为随状态变量（如 `current_step` 或 `active_agent`）变化。
* 通过工具切换：工具通过更新状态变量实现状态切换。
* 直接与用户交互：每种状态下的配置都直接处理用户消息。
* 状态持久化：状态在多轮对话之间保留。

## 适用场景 {#when-to-use}

如果需要强制遵循先后顺序（满足前置条件后才开放能力）、智能体在不同状态下都需要直接和用户对话，或需要构建多阶段的对话流程，请使用交接模式。这个模式尤其适合按特定顺序收集信息的客服场景，例如先收集保修编号，再处理退款。

## 基本实现 {#basic-implementation}

核心机制是由[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)返回 [`Command`](https://docs.langchain.com/oss/javascript/langgraph/graph-api#command) 来更新状态，从而切换到新的步骤或智能体：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, ToolMessage, type ToolRuntime } from "langchain";
import { Command } from "@langchain/langgraph";
import { z } from "zod";

const transferToSpecialist = tool(
  async (_, config: ToolRuntime<typeof StateSchema>) => {
    return new Command({
      update: {
        messages: [
          new ToolMessage({  // [!code highlight]
            content: "Transferred to specialist",
            tool_call_id: config.toolCallId  // [!code highlight]
          })
        ],
        currentStep: "specialist"  // Triggers behavior change
      }
    });
  },
  {
    name: "transfer_to_specialist",
    description: "Transfer to the specialist agent.",
    schema: z.object({})
  }
);
```

> [!NOTE]
>
> **为什么要附带 `ToolMessage`？** 大语言模型调用工具后会等待响应。具有匹配 `tool_call_id` 的 `ToolMessage` 会完成这次请求与响应的配对。如果缺少这条消息，对话历史的结构就会出错。因此，只要交接工具更新了消息，就必须附带这条响应。

完整实现见下方教程。

> [card] [教程：用交接模式构建客服智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs-customer-support.md)
>
> 学习如何用交接模式构建客服智能体，让一个智能体在多套配置之间切换。

## 实现方式 {#implementation-approaches}

有两种方式实现交接：[**使用中间件的单智能体**](#single-agent-with-middleware)（一个动态配置的智能体），或[**多个智能体子图**](#multiple-agent-subgraphs)（由不同智能体充当图节点）。

### 使用中间件的单智能体 {#single-agent-with-middleware}

单个智能体根据状态改变行为。中间件拦截每次模型调用，动态调整系统提示词和可用工具。工具通过更新状态变量触发切换：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, ToolMessage, type ToolRuntime } from "langchain";
import { Command } from "@langchain/langgraph";
import { z } from "zod";

const recordWarrantyStatus = tool(
  async ({ status }, config: ToolRuntime<typeof StateSchema>) => {
    return new Command({
      update: {
        messages: [
          new ToolMessage({
            content: `Warranty status recorded: ${status}`,
            tool_call_id: config.toolCallId,
          }),
        ],
        warrantyStatus: status,
        currentStep: "specialist", // Update state to trigger transition
      },
    });
  },
  {
    name: "record_warranty_status",
    description: "Record warranty status and transition to next step.",
    schema: z.object({
      status: z.string(),
    }),
  }
);
```

> [accordion] 完整示例：使用中间件的客服智能体
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import {
>   createAgent,
>   createMiddleware,
>   tool,
>   ToolMessage,
>   type ToolRuntime,
> } from "langchain";
> import { Command, MemorySaver, StateSchema } from "@langchain/langgraph";
> import { z } from "zod";
>
> // 1. Define state with current_step tracker
> const SupportState = new StateSchema({ // [!code highlight]
>   currentStep: z.string().default("triage"), // [!code highlight]
>   warrantyStatus: z.string().optional(),
> });
>
> // 2. Tools update currentStep via Command
> const recordWarrantyStatus = tool(
>   async ({ status }, config: ToolRuntime<typeof SupportState.State>) => {
>     return new Command({ // [!code highlight]
>       update: { // [!code highlight]
>         messages: [ // [!code highlight]
>           new ToolMessage({
>             content: `Warranty status recorded: ${status}`,
>             tool_call_id: config.toolCallId,
>           }),
>         ],
>         warrantyStatus: status,
>         // Transition to next step
>         currentStep: "specialist", // [!code highlight]
>       },
>     });
>   },
>   {
>     name: "record_warranty_status",
>     description: "Record warranty status and transition",
>     schema: z.object({ status: z.string() }),
>   }
> );
>
> // 3. Middleware applies dynamic configuration based on currentStep
> const applyStepConfig = createMiddleware({
>   name: "applyStepConfig",
>   stateSchema: SupportState, // [!code highlight]
>   wrapModelCall: async (request, handler) => {
>     const step = request.state.currentStep || "triage"; // [!code highlight]
>
>     // Map steps to their configurations
>     const configs = {
>       triage: {
>         prompt: "Collect warranty information...",
>         tools: [recordWarrantyStatus],
>       },
>       specialist: {
>         prompt: `Provide solutions based on warranty: ${request.state.warrantyStatus}`,
>         tools: [provideSolution, escalate],
>       },
>     };
>
>     const config = configs[step as keyof typeof configs];
>     return handler({
>       ...request,
>       systemPrompt: config.prompt,
>       tools: config.tools,
>     });
>   },
> });
>
> // 4. Create agent with middleware
> const agent = createAgent({
>   model,
>   tools: [recordWarrantyStatus, provideSolution, escalate],
>   middleware: [applyStepConfig], // [!code highlight]
>   checkpointer: new MemorySaver(), // Persist state across turns  // [!code highlight]
> });
> ```

### 多个智能体子图 {#multiple-agent-subgraphs}

多个不同的智能体是图中的不同节点。交接工具使用 `Command.PARENT` 在智能体节点之间切换，指定下一个要执行的节点。

> [!WARNING]
>
> 子图之间交接需要仔细做好[**上下文工程**](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)。与单智能体的中间件不同（消息历史自然延续），你必须明确决定哪些消息在智能体之间传递。如果处理不当，智能体可能收到结构错误的对话历史或过多的上下文。请参阅下方的[上下文工程](#context-engineering)。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import {
  tool,
  ToolMessage,
  AIMessage,
  type ToolRuntime,
} from "langchain";
import { Command, StateSchema, MessagesValue } from "@langchain/langgraph";

const CustomState = new StateSchema({
  messages: MessagesValue,
});

const transferToSales = tool(
  async (_, runtime: ToolRuntime<typeof CustomState.State>) => {
    const lastAiMessage = runtime.state.messages // [!code highlight]
      .reverse() // [!code highlight]
      .find(AIMessage.isInstance); // [!code highlight]

    const transferMessage = new ToolMessage({ // [!code highlight]
      content: "Transferred to sales agent", // [!code highlight]
      tool_call_id: runtime.toolCallId, // [!code highlight]
    }); // [!code highlight]
    return new Command({
      goto: "sales_agent",
      update: {
        activeAgent: "sales_agent",
        messages: [lastAiMessage, transferMessage].filter(Boolean), // [!code highlight]
      },
      graph: Command.PARENT,
    });
  },
  {
    name: "transfer_to_sales",
    description: "Transfer to the sales agent.",
    schema: z.object({}),
  }
);
```

> [accordion] 完整示例：通过交接连接销售与支持
>
> 此示例展示了一个由独立的销售智能体和支持智能体组成的多智能体系统。每个智能体都是一个单独的图节点，双方可以通过交接工具将对话交给对方。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import {
>   StateGraph,
>   START,
>   END,
>   StateSchema,
>   MessagesValue,
>   Command,
>   ConditionalEdgeRouter,
>   GraphNode,
> } from "@langchain/langgraph";
> import { createAgent, AIMessage, ToolMessage } from "langchain";
> import { tool, ToolRuntime } from "@langchain/core/tools";
> import { z } from "zod/v4";
>
> // 1. Define state with active_agent tracker
> const MultiAgentState = new StateSchema({
>   messages: MessagesValue,
>   activeAgent: z.string().optional(),
> });
>
> // 2. Create handoff tools
> const transferToSales = tool(
>   async (_, runtime: ToolRuntime<typeof MultiAgentState.State>) => {
>     const lastAiMessage = [...runtime.state.messages] // [!code highlight]
>       .reverse() // [!code highlight]
>       .find(AIMessage.isInstance); // [!code highlight]
>     const transferMessage = new ToolMessage({ // [!code highlight]
>       content: "Transferred to sales agent from support agent", // [!code highlight]
>       tool_call_id: runtime.toolCallId, // [!code highlight]
>     }); // [!code highlight]
>     return new Command({
>       goto: "sales_agent",
>       update: {
>         activeAgent: "sales_agent",
>         messages: [lastAiMessage, transferMessage].filter(Boolean), // [!code highlight]
>       },
>       graph: Command.PARENT,
>     });
>   },
>   {
>     name: "transfer_to_sales",
>     description: "Transfer to the sales agent.",
>     schema: z.object({}),
>   }
> );
>
> const transferToSupport = tool(
>   async (_, runtime: ToolRuntime<typeof MultiAgentState.State>) => {
>     const lastAiMessage = [...runtime.state.messages] // [!code highlight]
>       .reverse() // [!code highlight]
>       .find(AIMessage.isInstance); // [!code highlight]
>     const transferMessage = new ToolMessage({ // [!code highlight]
>       content: "Transferred to support agent from sales agent", // [!code highlight]
>       tool_call_id: runtime.toolCallId, // [!code highlight]
>     }); // [!code highlight]
>     return new Command({
>       goto: "support_agent",
>       update: {
>         activeAgent: "support_agent",
>         messages: [lastAiMessage, transferMessage].filter(Boolean), // [!code highlight]
>       },
>       graph: Command.PARENT,
>     });
>   },
>   {
>     name: "transfer_to_support",
>     description: "Transfer to the support agent.",
>     schema: z.object({}),
>   }
> );
>
> // 3. Create agents with handoff tools
> const salesAgent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [transferToSupport],
>   systemPrompt:
>     "You are a sales agent. Help with sales inquiries. If asked about technical issues or support, transfer to the support agent.",
> });
>
> const supportAgent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [transferToSales],
>   systemPrompt:
>     "You are a support agent. Help with technical issues. If asked about pricing or purchasing, transfer to the sales agent.",
> });
>
> // 4. Create agent nodes that invoke the agents
> const callSalesAgent: GraphNode<typeof MultiAgentState.State> = async (state) => {
>   const response = await salesAgent.invoke(state);
>   return response;
> };
>
> const callSupportAgent: GraphNode<typeof MultiAgentState.State> = async (state) => {
>   const response = await supportAgent.invoke(state);
>   return response;
> };
>
> // 5. Create router that checks if we should end or continue
> const routeAfterAgent: ConditionalEdgeRouter<{ InputSchema: typeof MultiAgentState.State; Nodes: "sales_agent" | "support_agent" }> = (state) => {
>   const messages = state.messages ?? [];
>
>   // Check the last message - if it's an AIMessage without tool calls, we're done
>   if (messages.length > 0) {
>     const lastMsg = messages[messages.length - 1];
>     if (lastMsg instanceof AIMessage && !lastMsg.tool_calls?.length) { // [!code highlight]
>       return END; // [!code highlight]
>     } // [!code highlight]
>   }
>
>   // Otherwise route to the active agent
>   const active = state.activeAgent ?? "sales_agent";
>   return active as "sales_agent" | "support_agent";
> };
>
> const routeInitial: ConditionalEdgeRouter<{ InputSchema: typeof MultiAgentState.State; Nodes: "sales_agent" | "support_agent" }> = (state) => {
>   // Route to the active agent based on state, default to sales agent
>   return (state.activeAgent ?? "sales_agent") as
>     | "sales_agent"
>     | "support_agent";
> };
>
> // 6. Build the graph
> const builder = new StateGraph(MultiAgentState)
>   .addNode("sales_agent", callSalesAgent)
>   .addNode("support_agent", callSupportAgent);
>   // Start with conditional routing based on initial activeAgent
>   .addConditionalEdges(START, routeInitial, [
>     "sales_agent",
>     "support_agent",
>   ])
>   // After each agent, check if we should end or route to another agent
>   .addConditionalEdges("sales_agent", routeAfterAgent, [
>     "sales_agent",
>     "support_agent",
>     END,
>   ]);
>   builder.addConditionalEdges("support_agent", routeAfterAgent, [
>     "sales_agent",
>     "support_agent",
>     END,
>   ]);
>
> const graph = builder.compile();
> const result = await graph.invoke({
>   messages: [
>     {
>       role: "user",
>       content: "Hi, I'm having trouble with my account login. Can you help?",
>     },
>   ],
> });
>
> for (const msg of result.messages) {
>   console.log(msg.content);
> }
> ```

> [!TIP]
>
> 大多数交接场景采用**使用中间件的单智能体**即可，实现更简单。只有需要定制不同智能体的实现时才用**多个智能体子图**，例如某个节点本身就是包含反思或检索步骤的复杂图。

#### 上下文工程 {#context-engineering}

通过子图交接，可以精确控制在智能体之间传递哪些消息。要保持对话历史有效，避免多余的上下文干扰下游智能体，这种精确控制很重要。更多内容见[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)指南。

**处理交接时的上下文**

在智能体之间交接时，请确保对话历史仍然有效。大语言模型要求工具调用和对应的响应成对出现，因此使用 `Command.PARENT` 交接给另一个智能体时，必须同时包含：

1. **包含工具调用的 `AIMessage`**（即触发交接的消息）。
2. **确认交接的 `ToolMessage`**（为该工具调用构造的响应）。

缺少任何一条，接收方看到的对话就不完整，可能出错或产生意外行为。

下方示例假设只调用了交接工具（没有并行工具调用）：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const transferToSales = tool(
  async (_, runtime: ToolRuntime<typeof MultiAgentState.State>) => {
    // Get the AI message that triggered this handoff
    const lastAiMessage = runtime.state.messages.at(-1);

    // Create an artificial tool response to complete the pair
    const transferMessage = new ToolMessage({
      content: "Transferred to sales agent",
      tool_call_id: runtime.toolCallId,
    });

    return new Command({
      goto: "sales_agent",
      update: {
        activeAgent: "sales_agent",
        // Pass only these two messages, not the full subagent history
        messages: [lastAiMessage, transferMessage],
      },
      graph: Command.PARENT,
    });
  },
  {
    name: "transfer_to_sales",
    description: "Transfer to the sales agent.",
    schema: z.object({}),
  }
);
```

> [!NOTE]
>
> **为什么不传递子智能体的所有消息？** 虽然交接时可以传入子智能体的完整对话，但这往往会带来问题。无关的内部推理可能让接收方困惑，还会增加不必要的 token 成本。只传递成对的交接消息，能让父图的上下文聚焦于整体协调。如果接收方需要更多上下文，可以在 ToolMessage 的内容中总结子智能体的工作，避免直接传递原始消息历史。

**将控制权交回用户**

将控制权交回用户时（即智能体的本轮结束），请确保最后一条消息是 `AIMessage`。这样能保持对话历史有效，并告知界面智能体已完成工作。

## 实现时的注意事项 {#implementation-considerations}

设计多智能体系统时，请考虑：

* **上下文筛选策略**：各个智能体会收到完整的对话历史、筛选后的部分，还是摘要？不同角色的智能体所需的上下文可能不同。
* **工具语义**：明确交接工具只更新路由状态，还是也会产生其他副作用。例如，`transfer_to_sales()` 是否也应该创建一条客服工单，还是应该将建单作为单独的操作？
* **Token 效率**：在上下文的完整性和 token 成本之间取得平衡。随着对话变长，总结和选择性传递上下文会变得更加重要。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/handoffs.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
