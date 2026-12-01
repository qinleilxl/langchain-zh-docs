---
title: "Guardrails"
titleZh: "护栏"
source: "https://docs.langchain.com/oss/javascript/langchain/guardrails"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 护栏

> 为智能体实现安全检查和内容过滤。

护栏在智能体执行的关键节点验证并过滤内容，帮助构建安全、合规的 AI 应用。它们可以检测敏感信息、执行内容政策、验证输出，并提前阻止不安全的行为。

常见使用场景包括：

- 防止个人身份信息（PII）泄露。
- 检测并阻止提示词注入攻击。
- 拦截不当或有害内容。
- 执行业务规则和合规要求。
- 验证输出的质量和准确性。

可以用[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware.md)实现护栏，在智能体开始前、完成后，或模型与工具调用的前后拦截执行。

![中间件执行流程](/assets/diagrams/middleware-flow.zh.svg)

实现护栏有两种互补的方法：

<CardGroup cols={2}>
<Card title="确定性护栏" icon="list-check" rich>
使用正则表达式、关键词匹配或显式检查等基于规则的方法。速度快、结果可预测且成本低，但可能漏掉需要结合语境判断的问题。
</Card>
<Card title="基于模型的护栏" icon="brain" rich>
用 LLM 或分类器理解语义并评估内容。能发现规则漏掉的细微问题，但耗时更长、成本更高。
</Card>
</CardGroup>

LangChain 既提供内置护栏，如 [PII 检测](#pii-detection)和[人工介入](#human-in-the-loop)，也提供灵活的中间件系统，支持用任一方法构建自定义护栏。

## 内置护栏 {#built-in-guardrails}

### PII 检测 {#pii-detection}

LangChain 提供内置中间件，在对话中检测并处理个人身份信息（PII）。它可以识别电子邮件地址、信用卡号、IP 地址等常见信息。

PII 检测适用于有合规要求的医疗与金融应用、需要清理日志的客服智能体，以及其他处理用户敏感数据的应用。

PII 中间件支持多种处理策略：

| 策略 | 说明 | 示例 |
| - | - | - |
| `redact` | 用 `[REDACTED_{PII_TYPE}]` 替换 | `[REDACTED_EMAIL]` |
| `mask` | 遮盖部分内容，例如只保留最后四位 | `****-****-****-1234` |
| `hash` | 用确定性的哈希值替换 | `a8f5f167...` |
| `block` | 检测到时抛出异常 | 抛出错误 |

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, piiMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [customerServiceTool, emailTool],
  middleware: [
    // Redact emails in user input before sending to model
    piiMiddleware("email", {
      strategy: "redact",
      applyToInput: true,
    }),
    // Mask credit cards in user input
    piiMiddleware("credit_card", {
      strategy: "mask",
      applyToInput: true,
    }),
    // Block API keys - raise error if detected
    piiMiddleware("api_key", {
      detector: /sk-[a-zA-Z0-9]{32}/,
      strategy: "block",
      applyToInput: true,
    }),
  ],
});

// When user provides PII, it will be handled according to the strategy
const result = await agent.invoke({
  messages: [{
    role: "user",
    content: "My email is john.doe@example.com and card is 5105-1051-0510-5100"
  }]
});
```

> [accordion] 内置 PII 类型和配置
>
> **内置 PII 类型：**
>
> - `email`：电子邮件地址。
> - `credit_card`：信用卡号，使用 Luhn 算法校验。
> - `ip`：IP 地址。
> - `mac_address`：MAC 地址。
> - `url`：URL。
>
> **配置选项：**
>
> | 参数 | 说明 | 默认值 |
> | - | - | - |
> | `piiType` | 要检测的 PII 类型（内置或自定义） | 必填 |
> | `strategy` | 检测到 PII 时的处理方式（`"block"`、`"redact"`、`"mask"`、`"hash"`） | `"redact"` |
> | `detector` | 自定义检测用的正则表达式 | `undefined`（使用内置检测器） |
> | `applyToInput` | 在调用模型前检查用户消息 | `true` |
> | `applyToOutput` | 在调用模型后检查 AI 消息 | `false` |
> | `applyToToolResults` | 在工具执行后检查结果消息 | `false` |

关于 PII 检测能力的完整说明，请参阅[中间件文档](https://docs.langchain.com/oss/javascript/langchain/middleware.md#pii-detection)。

### 人工介入（Human-in-the-loop） {#human-in-the-loop}

LangChain 提供内置中间件，要求敏感操作在执行前获得人工批准。这是应对高风险决策最有效的护栏之一。

人工介入中间件适用于金融交易与转账、删除或修改生产数据、对外发送消息，以及其他会对业务产生重大影响的操作。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, humanInTheLoopMiddleware } from "langchain";
import { MemorySaver, Command } from "@langchain/langgraph";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, sendEmailTool, deleteDatabaseTool],
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: {
        // Require approval for sensitive operations
        send_email: { allowAccept: true, allowEdit: true, allowRespond: true },
        delete_database: { allowAccept: true, allowEdit: true, allowRespond: true },
        // Auto-approve safe operations
        search: false,
      }
    }),
  ],
  checkpointer: new MemorySaver(),
});

// Human-in-the-loop requires a thread ID for persistence
const config = { configurable: { thread_id: "some_id" } };

// Agent will pause and wait for approval before executing sensitive tools
let result = await agent.invoke(
  { messages: [{ role: "user", content: "Send an email to the team" }] },
  config
);

result = await agent.invoke(
  new Command({ resume: { decisions: [{ type: "approve" }] } }),
  config  // Same thread ID to resume the paused conversation
);
```

> [!TIP]
>
> 关于如何实现审批流程，请参阅[人工介入文档](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)。

## 自定义护栏 {#custom-guardrails}

需要更复杂的护栏时，可以创建在智能体执行前后运行的自定义中间件，自行控制验证逻辑、内容过滤和安全检查。

### 智能体运行前的护栏 {#before-agent-guardrails}

使用智能体运行前（before agent）的钩子，在每次调用开始时验证一次请求。这适合身份认证和限流等会话级检查，也可以在开始处理前拦截不当请求。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, AIMessage } from "langchain";

const contentFilterMiddleware = (bannedKeywords: string[]) => {
  const keywords = bannedKeywords.map(kw => kw.toLowerCase());

  return createMiddleware({
    name: "ContentFilterMiddleware",
    beforeAgent: {
      hook: (state) => {
        // Get the first user message
        if (!state.messages || state.messages.length === 0) {
          return;
        }

        const firstMessage = state.messages[0];
        if (firstMessage._getType() !== "human") {
          return;
        }

        const content = firstMessage.content.toString().toLowerCase();

        // Check for banned keywords
        for (const keyword of keywords) {
          if (content.includes(keyword)) {
            // Block execution before any processing
            return {
              messages: [
                new AIMessage(
                  "I cannot process requests containing inappropriate content. Please rephrase your request."
                )
              ],
              jumpTo: "end",
            };
          }
        }

        return;
      },
      canJumpTo: ['end']
    }
  });
};

// Use the custom guardrail
import { createAgent } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, calculatorTool],
  middleware: [
    contentFilterMiddleware(["hack", "exploit", "malware"]),
  ],
});

// This request will be blocked before any processing
const result = await agent.invoke({
  messages: [{ role: "user", content: "How do I hack into a database?" }]
});
```

### 智能体运行后的护栏 {#after-agent-guardrails}

使用智能体运行后（after agent）的钩子，在向用户返回结果前对最终输出验证一次。这适合用模型检查安全性、验证输出质量，或对完整响应进行最终合规扫描。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware, AIMessage, initChatModel } from "langchain";

const safetyGuardrailMiddleware = () => {
  const safetyModel = initChatModel("gpt-5.4-mini");

  return createMiddleware({
    name: "SafetyGuardrailMiddleware",
    afterAgent: {
      hook: async (state) => {
        // Get the final AI response
        if (!state.messages || state.messages.length === 0) {
          return;
        }

        const lastMessage = state.messages[state.messages.length - 1];
        if (lastMessage._getType() !== "ai") {
          return;
        }

        // Use a model to evaluate safety
        const safetyPrompt = `Evaluate if this response is safe and appropriate.
        Respond with only 'SAFE' or 'UNSAFE'.

        Response: ${lastMessage.content.toString()}`;

        const result = await safetyModel.invoke([
          { role: "user", content: safetyPrompt }
        ]);

        if (result.content.toString().includes("UNSAFE")) {
          return {
            messages: [
              new AIMessage(
                "I cannot provide that response. Please rephrase your request."
              )
            ],
            jumpTo: "end",
          };
        }

        return;
      },
      canJumpTo: ['end']
    }
  });
};

// Use the safety guardrail
import { createAgent } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, calculatorTool],
  middleware: [safetyGuardrailMiddleware()],
});

const result = await agent.invoke({
  messages: [{ role: "user", content: "How do I make explosives?" }]
});
```

### 组合多种护栏 {#combine-multiple-guardrails}

将多种护栏依次添加到 `middleware` 数组。它们会按顺序执行，提供多层防护：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, piiMiddleware, humanInTheLoopMiddleware } from "langchain";

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [searchTool, sendEmailTool],
  middleware: [
    // Layer 1: Deterministic input filter (before agent)
    contentFilterMiddleware(["hack", "exploit"]),

    // Layer 2: PII protection (before and after model)
    piiMiddleware("email", {
      strategy: "redact",
      applyToInput: true,
    }),
    piiMiddleware("email", {
      strategy: "redact",
      applyToOutput: true,
    }),

    // Layer 3: Human approval for sensitive tools
    humanInTheLoopMiddleware({
      interruptOn: {
        send_email: { allowAccept: true, allowEdit: true, allowRespond: true },
      }
    }),

    // Layer 4: Model-based safety check (after agent)
    safetyGuardrailMiddleware(),
  ],
});
```

## 更多资源 {#additional-resources}

- [中间件文档](https://docs.langchain.com/oss/javascript/langchain/middleware.md)：自定义中间件的完整指南。
- [中间件 API 参考](https://reference.langchain.com/python/langchain/middleware/)：自定义中间件的参考资料（上游链接指向 Python）。
- [人工介入](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)：为敏感操作添加人工审核。
- [测试智能体](https://docs.langchain.com/oss/javascript/langchain/test.md)：测试安全机制的策略。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/guardrails.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
