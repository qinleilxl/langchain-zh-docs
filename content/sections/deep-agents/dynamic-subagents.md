---
title: "Dynamic subagents"
titleZh: "动态子智能体"
source: "https://docs.langchain.com/oss/python/deepagents/dynamic-subagents"
descriptionZh: "使用解释器，在代码中调度和编排 Deep Agents 的子智能体。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 动态子智能体

> 使用解释器，在代码中调度和编排 Deep Agents 的子智能体。

动态子智能体让智能体可以从解释器代码调度[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)。无需让模型每次单独选择一次子智能体调用。智能体可以用 JavaScript 的循环、分支和并行批次将工作分派给已配置的子智能体，并汇总结果。

工作涉及大量独立单元、需要多个视角，或适合递归分析时，可以使用这种模式。解释器的基础设置见[解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)。

> [!WARNING]
>
> 动态子智能体使用仍处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段的解释器运行时。API 和生命周期行为可能随版本变动。

> [!NOTE]
>
> 解释器要求 `langchain-quickjs>=0.2.0` 和 Python 3.11 或更高版本。

## 快速开始 {#quickstart}

动态子智能体需要[解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)中间件。请先安装并接入解释器。内置的[通用子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#default-subagent)无需额外配置即可处理基础的并行分派。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    subagents=[{
        "name": "reviewer",
        "description": "Reviews code for security issues, citing lines and severity",
        "system_prompt": "You are a security-focused code reviewer. Report issues with line numbers and severity.",
    }],
    middleware=[CodeInterpreterMiddleware()],
)
```

安装步骤和解释器设置见[解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md#quickstart)。

对于专业任务，可以配置具有独立名称、说明和系统提示词的自定义[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)。智能体会根据子智能体的名称和说明判断应该选择哪种角色。

要触发动态子智能体，可在给智能体的提示词中使用英文词语 “workflow”：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = agent.invoke({
    "messages": [{"role": "user", "content": "Run a workflow that reviews every file in src/routes/ and summarizes the top risks."}]
})
```

> [!TIP]
>
> **“workflow” 是个有用的触发词。** 解释器的系统提示词将 “workflow” 视为通过解释器组织工作的信号，让智能体在代码中以 `task()` 分派子智能体，而不必让模型逐项决定工具调用。把请求描述为 “workflow”，可以有意触发动态编排。如果只需要一次直接的委派，请按平常方式提出请求。

> [!NOTE]
>
> 如果你在 LangChain 的终端编码智能体 `dcode` 中使用动态子智能体，`dcode` 默认启用代码解释器，可以开箱即用。设置和用法见 [dcode 子智能体](https://docs.langchain.com/oss/deepagents/code/subagents.md)。

## 工作原理 {#how-it-works}

智能体配置了[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)和解释器中间件后，解释器会提供一个内置的全局函数 `task()`，用于在代码中调度子智能体。如果任务有大量独立单元，例如审查目录中的所有文件或对一批工单分类，可以用循环分派工作。这样可以按确定的流程执行，不需要模型逐项选择工具调用。

子智能体编排还支持递归语言模型（RLM）工作流，如[递归语言模型论文](https://arxiv.org/abs/2512.24601)所述：将当前要处理的数据保存在解释器变量中，从中选择片段，通过 `task()` 调用子智能体，最后整合结果。

许多编排工作流会把动态子智能体和[程序化工具调用（PTC）](https://docs.langchain.com/oss/python/deepagents/interpreters.md#programmatic-tool-calling-ptc)结合起来：从解释器代码中用 `tools.*` 查找或筛选输入，再通过 `task()` 分派子智能体。默认禁用 PTC，需要通过解释器中间件上的显式允许列表启用。

与 PTC 提供的工具调用能力类似，`task()` 打通了代码和子智能体执行之间的边界。默认隔离方式、审批边界和中间件选项见[安全](https://docs.langchain.com/oss/python/deepagents/interpreters.md#security)和[配置](https://docs.langchain.com/oss/python/deepagents/interpreters.md#configuration)。

> [!NOTE]
>
> 使用 `mode="thread"`（默认值）时，多轮编排可跨智能体轮次保留解释器变量。见解释器页面中的[持久化](https://docs.langchain.com/oss/python/deepagents/interpreters.md#persistence)。

`task()` 接受以下输入：

* `description`：给子智能体的提示词。
* `subagentType`：选择要运行的已配置子智能体。
* `responseSchema`（可选）：结构化输出的模式。

一次 `task()` 会运行完整的智能体循环，并返回子智能体的结果：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const review = await task({
  description: "Review src/auth/login.ts for auth issues. Cite line numbers.",
  subagentType: "reviewer",
  responseSchema: {
    type: "object",
    properties: {
      issues: { type: "array", items: { type: "object", properties: {
        file: { type: "string" }, line: { type: "number" },
        severity: { type: "string" }, description: { type: "string" },
      }}},
    },
  },
});

// With responseSchema, the result is already a typed value, so no JSON.parse is needed.
const critical = review.issues.filter((issue) => issue.severity === "high");
```

传入 `responseSchema` 后，返回值已经是带类型的 JavaScript 对象。只有在子智能体有意返回 JSON 字符串时，才需要调用 `JSON.parse`。

## 编排模式 {#patterns}

智能体根据任务形态选择策略。这些模式取决于它如何编写解释器代码，而不是固定配置；可以完成哪些工作取决于你提供的子智能体。所有模式都遵循同一种编排思路：把要处理的内容放在 JS 变量里，通过 `task()` 分派子智能体，再在代码中合并结果。下方用图示解释常见模式，并为每种模式提供可运行的示例。

### 分类后处理 {#classify-and-act}

先将条目分类，再根据分类将各条目交给专业的子智能体处理。这样可以处理需要不同专长的混合输入。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    Task[Task] --> Classify{Classifier}
    Classify --> |bug| A[Agent A]
    Classify --> |feature| B[Agent B]
    Classify --> |question| C[Agent C]
```

**使用场景：** 对支持工单、错误日志、用户反馈进行分类处理，或批量处理需要按类型区别对待的条目。

> [accordion] 示例：分类后处理
>
> **需要配置的内容**
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     subagents=[
>         {
>             "name": "bug-fixer",
>             "description": "Investigates bug reports and provides reproduction steps",
>             "system_prompt": "You are a bug triage specialist. Investigate each bug report and provide clear reproduction steps.",
>         },
>         {
>             "name": "feature-analyst",
>             "description": "Evaluates feature requests for feasibility and effort",
>             "system_prompt": "You are a product analyst. Evaluate each feature request for technical feasibility, estimated effort, and potential impact.",
>         },
>         {
>             "name": "support-agent",
>             "description": "Answers user questions based on documentation",
>             "system_prompt": "You are a support specialist. Answer user questions clearly based on the available documentation.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> **智能体编写的代码**
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // The agent has already classified each ticket; this routes every item to
> // the right specialist and collects the handled results.
> const SPECIALIST = { bug: "bug-fixer", feature: "feature-analyst", question: "support-agent" };
>
> const handled = await Promise.all(
>   tickets.map((ticket) =>
>     task({
>       description: `Handle this ${ticket.category}:\n${ticket.text}`,
>       subagentType: SPECIALIST[ticket.category],
>     }),
>   ),
> );
> // ... group handled results by category into a single triage report
> handled;
> ```

### 并行分派并汇总 {#fan-out-and-synthesize}

智能体对多项内容并行分派相同类型的工作，然后将结果汇总。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    Items[Items] --> W1[Worker]
    Items --> W2[Worker]
    Items --> W3[Worker]
    W1 --> Collect[Collect]
    W2 --> Collect
    W3 --> Collect
    Collect --> Synth[Synthesize]
```

**使用场景：** 对目录中的文件进行代码审查、分析一批文档、处理日志文件，或对多个服务执行相同检查。

从解释器代码中查找文件需要[程序化工具调用（PTC）](https://docs.langchain.com/oss/python/deepagents/interpreters.md#programmatic-tool-calling-ptc)。请在解释器中间件的 PTC 允许列表中启用 `glob`。

> [accordion] 示例：并行分派并汇总
>
> **需要配置的内容**
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     subagents=[{
>         "name": "reviewer",
>         "description": "Reviews code for security issues, citing lines and severity",
>         "system_prompt": "You are a security-focused code reviewer. Read the file carefully and report any authentication or authorization issues with line numbers and severity.",
>     }],
>     middleware=[CodeInterpreterMiddleware(ptc=["glob"])],
> )
> ```
>
> **智能体编写的代码**
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // One reviewer per file, dispatched in parallel, then findings merged.
> const files = (await tools.glob({ pattern: "src/routes/**/*.ts" }))
>   .split("\n")
>   .filter(Boolean);
>
> const reviews = await Promise.all(
>   files.map((file) =>
>     task({
>       description: `Review ${file} for authentication issues. Cite line numbers.`,
>       subagentType: "reviewer",
>       responseSchema: issuesSchema, // -> { issues: [{ file, line, severity }] }
>     }),
>   ),
> );
>
> const issues = reviews.flatMap((r) => r.issues);
> // ... sort by severity, drop duplicates, summarize the top risks
> issues;
> ```

### 对抗式验证 {#adversarial-verification}

采用两轮处理。第一轮提出发现，第二轮将每项发现交给独立的验证者，只有达成共识的发现才会保留。当置信度比速度更重要时，这能减少误报。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    Items[Items] --> Workers[Workers]
    Workers --> Findings[Findings]
    Findings --> V1[Verifier]
    Findings --> V2[Verifier]
    Findings --> V3[Verifier]
    V1 --> Vote[Majority vote]
    V2 --> Vote
    V3 --> Vote
    Vote --> Confirmed[Confirmed]
```

**使用场景：** 误报代价高的安全审计、合规检查，以及其他需要高度确信发现准确的审查。

> [accordion] 示例：对抗式验证
>
> **需要配置的内容**
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     subagents=[
>         {
>             "name": "reviewer",
>             "description": "Finds potential security vulnerabilities in code",
>             "system_prompt": "You are a security auditor. Find potential vulnerabilities and report each with file, line, and description.",
>         },
>         {
>             "name": "verifier",
>             "description": "Independently verifies whether a reported vulnerability is real",
>             "system_prompt": "You are a security verification specialist. Given a reported vulnerability, independently verify whether it is exploitable. Be skeptical. Only confirm real issues.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> **智能体编写的代码**
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // Pass 1: audit. Pass 2: verify each finding independently; keep only confirmed.
> const { findings } = await task({
>   description: "Audit the payments module for vulnerabilities.",
>   subagentType: "reviewer",
>   responseSchema: findingsSchema, // -> { findings: [{ id, file, line, description }] }
> });
>
> const verdicts = await Promise.all(
>   findings.map((f) =>
>     task({
>       description: `Verify ${f.file}:${f.line} (${f.description}). Confirm or refute.`,
>       subagentType: "verifier",
>       responseSchema: verdictSchema, // -> { confirmed: boolean }
>     }),
>   ),
> );
>
> const confirmed = findings.filter((_, i) => verdicts[i]?.confirmed);
> // ... report only the confirmed vulnerabilities
> confirmed;
> ```

### 生成后筛选 {#generate-and-filter}

多个子智能体分别针对同一问题给出独立方案。智能体在代码中比较、评分和筛选结果，只保留最好的方案。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    Prompt[Prompt] --> G1[Generator]
    Prompt --> G2[Generator]
    Prompt --> G3[Generator]
    G1 --> Filter[Filter + rank]
    G2 --> Filter
    G3 --> Filter
    Filter --> Best[Best result]
```

**使用场景：** 架构提案、重构策略、内容变体，以及任何先探索多个方案再决定能取得更好结果的任务。

> [accordion] 示例：生成后筛选
>
> **需要配置的内容**
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     subagents=[{
>         "name": "architect",
>         "description": "Proposes a database schema design with tradeoff analysis",
>         "system_prompt": "You are a database architect. Propose a schema design for the given requirements. Include tradeoffs, migration considerations, and a clear rationale.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> **智能体编写的代码**
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // Generate independent proposals in parallel, then score and keep the best.
> const proposals = await Promise.all(
>   [1, 2, 3].map((n) =>
>     task({
>       description: `Approach ${n}: redesign the orders schema, with tradeoffs.`,
>       subagentType: "architect",
>       responseSchema: designSchema, // -> { design, tradeoffs }
>     }),
>   ),
> );
>
> // ... score each proposal against the requirements
> const best = proposals.sort((a, b) => score(b) - score(a))[0];
> best;
> ```

### 淘汰赛 {#tournament}

由评审子智能体将各个方案两两比较，获胜者晋级后续淘汰轮次。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A1[Attempt] --> J1{Judge}
    A2[Attempt] --> J1
    A3[Attempt] --> J2{Judge}
    A4[Attempt] --> J2
    J1 --> JF{Final}
    J2 --> JF
    JF --> Winner[Winner]
```

**使用场景：** 按主观标准优化、挑选风格，或在竞争方案之间作出选择。

> [accordion] 示例：淘汰赛
>
> **需要配置的内容**
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     subagents=[
>         {
>             "name": "writer",
>             "description": "Rewrites a function with a focus on readability and clarity",
>             "system_prompt": "You are an expert programmer focused on clean code. Rewrite the given function to maximize readability. Explain your choices.",
>         },
>         {
>             "name": "judge",
>             "description": "Compares two code implementations and picks the more readable one",
>             "system_prompt": "You are a code quality judge. Compare two implementations and pick the more readable one. Justify your choice with specific criteria.",
>         },
>     ],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> **智能体编写的代码**
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // Generate variants, then judge pairwise until a single winner remains.
> let bracket = await Promise.all(
>   [1, 2, 3, 4, 5].map((n) =>
>     task({ description: `Rewrite processOrder for readability (variant ${n}).`, subagentType: "writer" }),
>   ),
> );
>
> while (bracket.length > 1) {
>   const winners = [];
>   for (let i = 0; i < bracket.length; i += 2) {
>     if (bracket[i + 1] === undefined) { winners.push(bracket[i]); break; }
>     const { winner } = await task({
>       description: `Pick the more readable:\n\nA:\n${bracket[i]}\n\nB:\n${bracket[i + 1]}`,
>       subagentType: "judge",
>       responseSchema: pickSchema, // -> { winner: "A" | "B" }
>     });
>     winners.push(winner === "A" ? bracket[i] : bracket[i + 1]);
>   }
>   bracket = winners;
> }
> bracket[0]; // the winning rewrite
> ```

### 循环直至完成 {#loop-until-done}

智能体在循环中持续查找内容，对照已有发现去重，直到没有新结果。适用于事先不知道工作范围的场景。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    Agent[Agent] --> Check{New findings?}
    Check --> |yes| Agent
    Check --> |no| Done[Done]
```

**使用场景：** 穷尽式搜索、查找无用代码、依赖审计，以及其他更注重覆盖率而非固定结果数的扫描任务。

> [accordion] 示例：循环直至完成
>
> **需要配置的内容**
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_quickjs import CodeInterpreterMiddleware
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     subagents=[{
>         "name": "analyzer",
>         "description": "Analyzes code for unused exports, functions, and dead code paths",
>         "system_prompt": "You are a code analyst specializing in dead code detection. Find unused exports, unreachable functions, and orphaned modules. Report each with file path and evidence.",
>     }],
>     middleware=[CodeInterpreterMiddleware()],
> )
> ```
>
> **智能体编写的代码**
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> // Keep dispatching rounds, deduping against what's found, until a round adds nothing.
> const seen = new Set();
> const found = [];
>
> while (true) {
>   const { items } = await task({
>     description: `Find dead code. Already found: ${[...seen].join(", ") || "(none)"}.`,
>     subagentType: "analyzer",
>     responseSchema: itemsSchema, // -> { items: [{ id, file }] }
>   });
>   const fresh = items.filter((i) => !seen.has(i.id));
>   if (fresh.length === 0) break; // converged: nothing new
>   for (const i of fresh) { seen.add(i.id); found.push(i); }
> }
> found;
> ```

> [!WARNING]
>
> `task()` 在已经运行的 `eval` 调用内部执行调度，不经过普通工具调用路径。因此，父智能体上的 `interrupt_on` 审批工作流不会逐次应用到这些调度。如果希望在执行子智能体编排前取得批准，请对 `eval` 工具本身设置审批。

## 禁用动态子智能体 {#disable-dynamic-subagents}

只要智能体拥有子智能体，默认就启用动态调度。如果只想通过普通的 `task` 工具调用子智能体，请禁用动态调度。其他中间件选项见解释器页面的[配置](https://docs.langchain.com/oss/python/deepagents/interpreters.md#configuration)。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    subagents=[{"name": "reviewer", "description": "Reviews code", "system_prompt": "Review code."}],
    middleware=[CodeInterpreterMiddleware(subagents=False)],
)
```

## 相关文档 {#see-also}

* [解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)：QuickJS 设置、程序化工具调用、持久化、安全和中间件配置。
* [子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)：配置子智能体的名称、说明和系统提示词。
* [事件流式传输](https://docs.langchain.com/oss/python/deepagents/event-streaming.md)：流式传输协调者和受委派的子智能体的更新。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/dynamic-subagents.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
