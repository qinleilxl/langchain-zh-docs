---
title: "Custom middleware"
titleZh: "自定义中间件"
descriptionZh: "通过智能体执行流程中的钩子编写自定义中间件。"
source: https://docs.langchain.com/oss/javascript/langchain/middleware/custom
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先用索引查找相关页面。

# 自定义中间件

通过实现在智能体执行流程的特定位置运行的钩子，可以构建自定义中间件。

## 钩子 {#hooks}

中间件有两类钩子，可在不同位置介入智能体的执行：

<Card title="节点式钩子" href="#node-style-hooks" rich>
在指定执行位置依次运行。
</Card>

<Card title="包装式钩子" href="#wrap-style-hooks" rich>
包装每次模型或工具调用。
</Card>

### 节点式钩子 {#node-style-hooks}

在指定执行位置依次运行。适用于日志记录、验证和状态更新。

根据中间件的需要选择节点式钩子或包装式钩子。

**节点式钩子**在特定位置执行：

| 钩子 | 运行时机 |
| - | - |
| `beforeAgent` | 智能体启动之前（每次调用执行一次） |
| `beforeModel` | 每次调用模型之前 |
| `afterModel` | 每次模型返回响应之后 |
| `afterAgent` | 智能体完成之后（每次调用执行一次） |

**包装式钩子**包裹每次调用，因此可以控制执行过程：

| 钩子 | 运行时机 |
| - | - |
| `wrapModelCall` | 包装每次模型调用 |
| `wrapToolCall` | 包装每次工具调用 |

**示例：**

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, AIMessage } from "langchain";

const createMessageLimitMiddleware = (maxMessages: number = 50) => {
  return createMiddleware({
    name: "MessageLimitMiddleware",
    beforeModel: {
      canJumpTo: ["end"],
      hook: (state) => {
        if (state.messages.length === maxMessages) {
          return {
            messages: [new AIMessage("Conversation limit reached.")],
            jumpTo: "end",
          };
        }
        return;
      }
    },
    afterModel: (state) => {
      const lastMessage = state.messages[state.messages.length - 1];
      console.log(`Model returned: ${lastMessage.content}`);
      return;
    },
  });
};
```

### 包装式钩子 {#wrap-style-hooks}

在执行过程中拦截调用，控制何时调用处理函数。适用于重试、缓存和转换。

你可以不调用处理函数（提前结束）、调用一次（正常执行）或多次调用（重试）。

**可用钩子：**

* `wrapModelCall`：包装每次模型调用。
* `wrapToolCall`：包装每次工具调用。

**示例：**

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware } from "langchain";

const createRetryMiddleware = (maxRetries: number = 3) => {
  return createMiddleware({
    name: "RetryMiddleware",
    wrapModelCall: (request, handler) => {
      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          return handler(request);
        } catch (e) {
          if (attempt === maxRetries - 1) {
            throw e;
          }
          console.log(`Retry ${attempt + 1}/${maxRetries} after error: ${e}`);
        }
      }
      throw new Error("Unreachable");
    },
  });
};
```

## 更新状态 {#state-updates}

节点式和包装式钩子都能更新智能体状态，但机制不同：

* **节点式钩子**（`beforeAgent`、`beforeModel`、`afterModel`、`afterAgent`）：直接返回一个对象，由图的归约器将其应用到智能体状态。
* **包装式钩子**（`wrapModelCall`、`wrapToolCall`）：处理模型调用时，直接返回 [`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command)，将状态更新与模型响应一起传递。处理工具调用时，也直接返回 [`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command)。当需要基于调用期间的逻辑跟踪或更新状态时，可以采用此方法，例如追踪摘要触发点、用量元数据，或记录根据请求或响应计算出的自定义字段。

### 节点式钩子 {#node-style-hooks-2}

节点式钩子返回对象即可将更新合并到智能体状态。对象的键与状态字段对应。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware } from "langchain";
import * as z from "zod";

const trackingStateSchema = z.object({
  modelCallCount: z.number().default(0),
});

const incrementAfterModel = createMiddleware({
  name: "incrementAfterModel",
  stateSchema: trackingStateSchema,
  afterModel: (state) => {
    return { modelCallCount: state.modelCallCount + 1 };
  },
});
```

### 包装式钩子 {#wrap-style-hooks-2}

在 `wrapModelCall` 中直接返回 [`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command)，即可从模型调用层注入状态更新：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createMiddleware } from "langchain";
import { Command } from "@langchain/langgraph";

const usageTrackingStateSchema = z.object({
  lastModelCallTokens: z.number().optional(),
});

const trackUsage = createMiddleware({
  name: "trackUsage",
  stateSchema: usageTrackingStateSchema,
  wrapModelCall: async (request, handler) => {
    const response = await handler(request);
    return new Command({ update: { lastModelCallTokens: 150 } });
  },
});
```

[`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command) 会经过图的归约器，使更新正确生效；消息会追加到现有状态，而不是替换它。

#### 多个中间件的组合 {#composition-with-multiple-middleware}

多层中间件返回响应时，框架会继续传递最后生成的 `AIMessage`：

* **传递 AIMessage**：每层中间件的 `handler()` 都接收上一层的 `AIMessage`。如果该层返回一个 `AIMessage`，这条消息会成为下一层处理函数的输入。
* **不更新消息的 Command 会透传**：如果某层返回的 `Command` 所包含的状态更新不涉及 `messages`，框架不会用它改动消息流。下一层处理函数会接收返回该命令的上一层产生的 `AIMessage`。
* **归约器规则与重试安全**：命令仍会经过归约器（追加消息，冲突时外层优先）。重试逻辑会丢弃此前调用返回的命令。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import * as z from "zod";
import { createMiddleware } from "langchain";
import { Command, StateSchema, ReducedValue } from "@langchain/langgraph";
import { AIMessage, SystemMessage } from "@langchain/core/messages";

/** Last-wins reducer: when both middleware write, outer overwrites inner. */
const customMiddlewareStateSchema = new StateSchema({
  traceLayer: new ReducedValue(
    z.string().optional(),
    { reducer: (a, b) => b },
  ),
});

const outerMiddleware = createMiddleware({
  name: "OuterMiddleware",
  stateSchema: customMiddlewareStateSchema,
  wrapModelCall: async (_request, handler) => {
    await handler(_request);
    return new Command({
      update: {
        traceLayer: "outer",
        messages: [new SystemMessage({ content: "[Outer ran]" })],
      },
    });
  },
});

const innerMiddleware = createMiddleware({
  name: "InnerMiddleware",
  stateSchema: customMiddlewareStateSchema,
  wrapModelCall: async (_request, handler) => {
    await handler(_request);
    return new Command({
      update: {
        traceLayer: "inner",
        messages: [new SystemMessage({ content: "[Inner ran]" })],
      },
    });
  },
});
```

## 创建中间件 {#create-middleware}

`createMiddleware` 接受三个配置字段，智能体工厂在编译时会读取它们：

* `stateSchema`：用自定义字段扩展智能体状态。参阅[自定义状态模式](#custom-state-schema)。
* `tools`：注册随中间件提供的附加工具。
* `streamTransformers`：注册区分作用域的流转换器工厂。参阅[自定义流转换器](#custom-stream-transformers)。

用 `createMiddleware` 函数定义自定义中间件：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware } from "langchain";

const loggingMiddleware = createMiddleware({
  name: "LoggingMiddleware",
  beforeModel: (state) => {
    console.log(`About to call model with ${state.messages.length} messages`);
    return;
  },
  afterModel: (state) => {
    const lastMessage = state.messages[state.messages.length - 1];
    console.log(`Model returned: ${lastMessage.content}`);
    return;
  },
});
```

## 自定义状态模式 {#custom-state-schema}

如果中间件需要跨钩子跟踪状态，可以给智能体状态添加自定义属性，用来：

* **跨执行步骤跟踪状态**：在整个智能体执行期间保存计数器、标志或其他值。

* **在钩子间共享数据**：将信息从 `beforeModel` 传到 `afterModel`，或在不同中间件实例间传递。

* **实现跨环节功能**：不修改智能体核心逻辑，就能加入频率限制、用量跟踪、用户上下文和审计日志等功能。

* **按条件决策**：根据累计的状态决定是否继续执行、跳转到不同节点，或动态调整行为。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, createAgent, HumanMessage } from "langchain";
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const CustomState = new StateSchema({
  modelCallCount: z.number().default(0),
  userId: z.string().optional(),
});

const callCounterMiddleware = createMiddleware({
  name: "CallCounterMiddleware",
  stateSchema: CustomState,
  beforeModel: {
    canJumpTo: ["end"],
    hook: (state) => {
      if (state.modelCallCount > 10) {
        return { jumpTo: "end" };
      }

      return;
    },
  },
  afterModel: (state) => {
    return { modelCallCount: state.modelCallCount + 1 };
  },
});

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [...],
  middleware: [callCounterMiddleware],
});

const result = await agent.invoke({
  messages: [new HumanMessage("Hello")],
  modelCallCount: 0,
  userId: "user-123",
});
```

状态字段可以是公开或私有的。以下划线（`_`）开头的字段视为私有，不会放进智能体的结果中。结果只包含无前置下划线的公开字段。

这适合保存不应暴露给调用方的中间件内部状态，例如临时跟踪变量或内部标志：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { StateSchema } from "@langchain/langgraph";
import * as z from "zod";

const PrivateState = new StateSchema({
  // Public field - included in invoke result
  publicCounter: z.number().default(0),
  // Private field - excluded from invoke result
  _internalFlag: z.boolean().default(false),
});

const middleware = createMiddleware({
  name: "ExampleMiddleware",
  stateSchema: PrivateState,
  afterModel: (state) => {
    // Both fields are accessible during execution
    if (state._internalFlag) {
      return { publicCounter: state.publicCounter + 1 };
    }
    return { _internalFlag: true };
  },
});

const result = await agent.invoke({
  messages: [new HumanMessage("Hello")],
  publicCounter: 0
});

// result only contains publicCounter, not _internalFlag
console.log(result.publicCounter); // 1
console.log(result._internalFlag); // undefined
```

## 自定义流转换器 {#custom-stream-transformers}

> [!NOTE]
>
> 通过中间件注册转换器需要 `langchain@1.4.3` 或更高版本。

中间件可以注册流转换器工厂，把实时智能体流中的事件投影到有类型的扩展通道。这适合提供计数器、旁路产物、部分输出，或在传输层遮盖信息，而无需依赖框架的内置投影。

编译时，中间件注册的工厂和调用方直接传给智能体工厂的工厂会合并。[最终排序规则](https://docs.langchain.com/oss/javascript/langchain/event-streaming.md#register-transformers-on-middleware)会将内置 `ToolCallTransformer` 放在最前面，并将调用方提供的条目放在最后。

将工厂元组作为 `streamTransformers` 传给 `createMiddleware`。每个工厂的类型为 `() => StreamTransformer<any>`（无参数），在每个作用域内调用一次。每次调用返回新转换器，以隔离各个子图。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, createMiddleware } from "langchain";

const toolActivityMiddleware = createMiddleware({
  name: "ToolActivityMiddleware",
  streamTransformers: [toolActivityTransformer],
});

const agent = createAgent({
  model: "gpt-5-nano",
  tools: [...],
  middleware: [toolActivityMiddleware],
});
```

完整排序规则与个人身份信息遮盖示例见[在中间件上注册转换器](https://docs.langchain.com/oss/javascript/langchain/event-streaming.md#register-transformers-on-middleware)。

## 自定义上下文 {#custom-context}

中间件可以定义自定义上下文模式，读取单次调用的元数据。上下文与状态不同：它是只读的，也不会在调用之间持久保存，因此适合：

* **用户信息**：传入执行期间不变的用户 ID、角色或偏好。
* **配置覆盖**：指定单次调用的设置，例如频率上限或功能开关。
* **租户或工作区上下文**：为多租户应用传入组织专用数据。
* **请求元数据**：传入请求 ID、API 密钥或中间件需要的其他元数据。

用 Zod 定义上下文模式，在中间件钩子中通过 `runtime.context` 访问它。TypeScript 会检查必填字段，确保调用 `agent.invoke()` 时提供这些字段。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, createMiddleware, HumanMessage } from "langchain";
import * as z from "zod";

const contextSchema = z.object({
  userId: z.string(),
  tenantId: z.string(),
  apiKey: z.string().optional(),
});

const userContextMiddleware = createMiddleware({
  name: "UserContextMiddleware",
  contextSchema,
  wrapModelCall: (request, handler) => {
    // Access context from runtime
    const { userId, tenantId } = request.runtime.context;

    // Add user context to system message
    const contextText = `User ID: ${userId}, Tenant: ${tenantId}`;
    const newSystemMessage = request.systemMessage.concat(contextText);

    return handler({
      ...request,
      systemMessage: newSystemMessage,
    });
  },
});

const agent = createAgent({
  model: "gpt-6.1-sol",
  middleware: [userContextMiddleware],
  tools: [],
  contextSchema,
});

const result = await agent.invoke(
  { messages: [new HumanMessage("Hello")] },
  // Required fields (userId, tenantId) must be provided
  {
    context: {
      userId: "user-123",
      tenantId: "acme-corp",
    },
  }
);
```

**上下文必填字段**：如果在 `contextSchema` 中定义了必填字段（未使用 `.optional()` 或 `.default()`），TypeScript 会要求调用 `agent.invoke()` 时提供它们。这保证类型安全，避免因缺少必要上下文而在运行时出错。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
// This will cause a TypeScript error if userId or tenantId are missing
const result = await agent.invoke(
  { messages: [new HumanMessage("Hello")] },
  { context: { userId: "user-123" } } // Error: tenantId is required
);
```

## 执行顺序 {#execution-order}

使用多个中间件时，需要了解它们的执行顺序：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const agent = createAgent({
  model: "gpt-6.1-sol",
  middleware: [middleware1, middleware2, middleware3],
  tools: [...],
});
```

> [accordion] 执行流程
>
> **前置钩子按配置顺序运行：**
>
> 1. `middleware1.beforeAgent()`
> 2. `middleware2.beforeAgent()`
> 3. `middleware3.beforeAgent()`
>
> **开始智能体循环**
>
> 4. `middleware1.beforeModel()`
> 5. `middleware2.beforeModel()`
> 6. `middleware3.beforeModel()`
>
> **包装式钩子像函数调用一样嵌套：**
>
> 7. `middleware1.wrapModelCall()` → `middleware2.wrapModelCall()` → `middleware3.wrapModelCall()` → 模型
>
> **后置钩子按相反顺序运行：**
>
> 8. `middleware3.afterModel()`
> 9. `middleware2.afterModel()`
> 10. `middleware1.afterModel()`
>
> **结束智能体循环**
>
> 11. `middleware3.afterAgent()`
> 12. `middleware2.afterAgent()`
> 13. `middleware1.afterAgent()`

**关键规则：**

* 前置钩子（`before...`）：从第一个到最后一个。
* 后置钩子（`after...`）：从最后一个到第一个。
* 包装式钩子（`wrap...`）：嵌套运行（第一个中间件包裹其余所有中间件）。

## 智能体跳转 {#agent-jumps}

要从中间件提前跳出，请返回含有 `jumpTo` 的对象：

**可用的跳转目标：**

* `'end'`：跳到智能体执行结束处（或第一个 `afterAgent` 钩子）。
* `'tools'`：跳到工具节点。
* `'model'`：跳到模型节点（或第一个 `beforeModel` 钩子）。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, createMiddleware, AIMessage } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  middleware: [
    createMiddleware({
      name: "BlockedContentMiddleware",
      beforeModel: {
        canJumpTo: ["end"],
        hook: (state) => {
          if (state.messages.at(-1)?.content.includes("BLOCKED")) {
            return {
              messages: [new AIMessage("I cannot respond to that request.")],
              jumpTo: "end" as const,
            };
          }
          return;
        },
      },
    }),
  ],
});

const result = await agent.invoke({
    messages: "Hello, world! BLOCKED"
});

/**
 * Expected output:
 * I cannot respond to that request.
 */
console.log(result.messages.at(-1)?.content);
```

## 最佳实践 {#best-practices}

1. 让中间件保持单一职责，每个只处理一件事。
2. 妥善处理错误，避免中间件出错导致智能体崩溃。
3. **选择合适的钩子：**
   * 日志、验证等顺序逻辑使用节点式钩子。
   * 重试、回退和缓存等流程控制使用包装式钩子。
4. 清楚记录所有自定义状态属性。
5. 在集成前独立对中间件做单元测试。
6. 考虑执行顺序，把关键中间件放在列表前面。
7. 尽可能使用内置中间件。

## 示例 {#examples}

### 动态提示词 {#dynamic-prompt}

在运行时动态修改系统提示词，在每次模型调用之前注入上下文、适用于特定用户的指令或其他信息。这是中间件最常见的用途之一。

使用 `ModelRequest` 的 `systemMessage` 字段读取和修改系统提示词。该字段包含一个 [`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage) 对象，即使创建智能体时传入的是字符串 [`systemPrompt`](https://reference.langchain.com/javascript/langchain/index/CreateAgentParams/systemPrompt)。

```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "openai:gpt-6.1-sol",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "anthropic:claude-sonnet-5",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "openrouter:z-ai/glm-5.2",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "fireworks:accounts/fireworks/models/glm-5p2",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "baseten:zai-org/GLM-5.2",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

const addContextMiddleware = createMiddleware({
  name: "AddContextMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

const agent = createAgent({
  model: "ollama:north-mini-code-1.0",
  systemPrompt: "You are a helpful assistant.",
  middleware: [addContextMiddleware],
});
```

使用 [`SystemMessage.concat`](https://reference.langchain.com/javascript/langchain-core/utils/stream/concat) 可保留其他中间件生成的缓存控制元数据或结构化内容块。

### 动态选择模型 {#dynamic-model-selection}

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, initChatModel } from "langchain";

const models = {
  complex: await initChatModel("claude-sonnet-4-6"),
  simple: await initChatModel("claude-haiku-4-5-20251001"),
};

const dynamicModelMiddleware = createMiddleware({
  name: "DynamicModelMiddleware",
  wrapModelCall: (request, handler) => {
    const modifiedRequest = { ...request };
    if (request.messages.length > 10) {
      modifiedRequest.model = models.complex;
    } else {
      modifiedRequest.model = models.simple;
    }
    return handler(modifiedRequest);
  },
});
```

### 动态选择工具 {#dynamically-selecting-tools}

在运行时选择相关工具可以提高性能和准确率。本节介绍如何筛选已预先注册的工具。要注册运行时发现的工具（例如从 MCP 服务器获得的工具），请参阅[运行时注册工具](https://docs.langchain.com/oss/javascript/langchain/tools.md#dynamic-tool-selection)。

**好处：**

* **提示词更短**：只向模型提供相关工具，减少复杂度。
* **选择更准确**：选项越少，模型越容易选对。
* **权限控制**：按用户的访问权限动态筛选工具。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, createMiddleware } from "langchain";

const toolSelectorMiddleware = createMiddleware({
  name: "ToolSelector",
  wrapModelCall: (request, handler) => {
    // Select a small, relevant subset of tools based on state/context
    const relevantTools = selectRelevantTools(request.state, request.runtime);
    const modifiedRequest = { ...request, tools: relevantTools };
    return handler(modifiedRequest);
  },
});

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: allTools,
  middleware: [toolSelectorMiddleware],
});
```

### 监控工具调用 {#tool-call-monitoring}

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware } from "langchain";

const toolMonitoringMiddleware = createMiddleware({
  name: "ToolMonitoringMiddleware",
  wrapToolCall: (request, handler) => {
    console.log(`Executing tool: ${request.toolCall.name}`);
    console.log(`Arguments: ${JSON.stringify(request.toolCall.args)}`);
    try {
      const result = handler(request);
      console.log("Tool completed successfully");
      return result;
    } catch (e) {
      console.log(`Tool failed: ${e}`);
      throw e;
    }
  },
});
```

### 提示词缓存（Anthropic） {#prompt-caching-anthropic}

使用 `ModelRequest` 的 `systemMessage` 字段在中间件中修改系统消息。它包含一个 [`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage) 对象，即使创建智能体时传入的是字符串 [`systemPrompt`](https://reference.langchain.com/javascript/langchain/index/CreateAgentParams/systemPrompt)。

**示例：串联中间件**。不同的中间件可以采用不同方式：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, SystemMessage, createAgent } from "langchain";

// Middleware 1: Uses systemMessage with simple concatenation
const myMiddleware = createMiddleware({
  name: "MyMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(`Additional context.`),
    });
  },
});

// Middleware 2: Uses systemMessage with structured content (preserves structure)
const myOtherMiddleware = createMiddleware({
  name: "MyOtherMiddleware",
  wrapModelCall: async (request, handler) => {
    return handler({
      ...request,
      systemMessage: request.systemMessage.concat(
        new SystemMessage({
          content: [
            {
              type: "text",
              text: " More additional context. This will be cached.",
              cache_control: { type: "ephemeral", ttl: "5m" },
            },
          ],
        })
      ),
    });
  },
});

const agent = createAgent({
  model: "google:gemini-4-hydrogen",
  systemPrompt: "You are a helpful assistant.",
  middleware: [myMiddleware, myOtherMiddleware],
});
```

得到的系统消息为：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
new SystemMessage({
  content: [
    { type: "text", text: "You are a helpful assistant." },
    { type: "text", text: "Additional context." },
    {
        type: "text",
        text: " More additional context. This will be cached.",
        cache_control: { type: "ephemeral", ttl: "5m" },
    },
  ],
});
```

使用 [`SystemMessage.concat`](https://reference.langchain.com/javascript/langchain-core/utils/stream/concat) 可保留其他中间件生成的缓存控制元数据或结构化内容块。

## 其他资源 {#additional-resources}

* [中间件 API 参考](https://reference.langchain.com/python/langchain/middleware/)
* [内置中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md)
* [测试智能体](https://docs.langchain.com/oss/javascript/langchain/test.md)

***

通过 MCP 将[这套文档](https://docs.langchain.com/use-these-docs.md)连接到你选用的智能体，即可实时查询。

在 [GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/middleware/custom.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
