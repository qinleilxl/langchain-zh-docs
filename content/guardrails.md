---
title: Guardrails
titleZh: 护栏
descriptionZh: 用中间件验证输入、输出和工具动作，为智能体配置护栏。
status: translated
source: https://docs.langchain.com/oss/python/langchain/guardrails
---

# 护栏

> 为智能体实现安全检查和内容过滤。

护栏在智能体执行的关键节点验证并过滤内容，帮助构建安全、合规的 AI 应用。它们可以检测敏感信息、执行内容政策、验证输出，并提前阻止不安全的行为。

常见使用场景包括：

* 防止个人身份信息（PII）泄露。
* 检测并阻止提示词注入攻击。
* 拦截不当或有害内容。
* 执行业务规则和合规要求。
* 验证输出的质量和准确性。

使用[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)实现护栏，可以在智能体开始前、完成后，或模型和工具调用的前后拦截执行。

![中间件执行流程](/assets/diagrams/middleware-flow.zh.svg)

实现护栏有两种互补的方法：

> **确定性护栏**
>
> 使用正则表达式、关键词匹配或显式检查等基于规则的方法。速度快、结果可预测且成本低，但可能漏掉需要结合语境判断的问题。

> **基于模型的护栏**
>
> 使用 LLM 或分类器理解语义并评估内容。能发现规则漏掉的细微问题，但耗时更长、成本更高。

LangChain 既提供内置护栏，如 [PII 检测](#pii-detection)和[人在回路](#human-in-the-loop)，也提供灵活的中间件系统，支持用任一方法构建自定义护栏。

## 内置护栏 {#built-in-guardrails}

### PII 检测 {#pii-detection}

LangChain 提供内置中间件，在对话中检测并处理个人身份信息（PII）。它可识别电子邮件地址、信用卡号、IP 地址等常见信息。

PII 检测适用于有合规要求的医疗与金融应用、需要清理日志的客服智能体，以及其他处理用户敏感数据的应用。

PII 中间件支持多种方式处理检测到的信息：

| 策略 | 说明 | 示例 |
| - | - | - |
| `redact` | 用 `[REDACTED_{PII_TYPE}]` 替换 | `[REDACTED_EMAIL]` |
| `mask` | 遮盖部分内容，例如只保留最后四位 | `****-****-****-1234` |
| `hash` | 用确定性的哈希值替换 | `a8f5f167...` |
| `block` | 检测到时抛出异常 | 抛出错误 |

> [!NOTE]
>
> 设置 `apply_to_output=True` 后，`PIIMiddleware` 还会通过注册的流转换器对流式传输的输出脱敏，包括文本增量、工具调用参数、工具输出和状态快照。需要 `langchain>=1.3.2`。参阅[在中间件中注册转换器](https://docs.langchain.com/oss/python/langchain/event-streaming.md#register-transformers-on-middleware)。
>
> 流转换器暂留每个文本块、工具调用参数和工具输出的最后 128 个字符，直到收到新内容或当前块结束。检测器会将暂留文本与新收到的增量一起检查。只要匹配项不超过 128 个字符，即使被拆在多个增量中，也会在任何匹配内容发出前被检测到。自定义检测器的匹配长度应不超过 128 个字符，否则较长匹配的开头可能在后续片段到达前发出。背景资料见 [OWASP AI Exchange：敏感输出处理](https://owaspai.org/go/sensitiveoutputhandling)和[流式护栏中跨片段边界的信息泄露](https://doi.org/10.5281/zenodo.22909585)。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware


agent = create_agent(
    model="gpt-6.1-sol",
    tools=[customer_service_tool, email_tool],
    middleware=[
        # Redact emails in user input before sending to model
        PIIMiddleware(
            "email",
            strategy="redact",
            apply_to_input=True,
        ),
        # Mask credit cards in user input
        PIIMiddleware(
            "credit_card",
            strategy="mask",
            apply_to_input=True,
        ),
        # Block API keys - raise error if detected
        PIIMiddleware(
            "api_key",
            detector=r"sk-[a-zA-Z0-9]{32}",
            strategy="block",
            apply_to_input=True,
        ),
    ],
)

# When user provides PII, it will be handled according to the strategy
result = agent.invoke({
    "messages": [{"role": "user", "content": "My email is john.doe@example.com and card is 5105-1051-0510-5100"}]
})
```

#### 内置 PII 类型和配置

**内置 PII 类型：**

* `email`：电子邮件地址。
* `credit_card`：信用卡号，使用 Luhn 算法校验。
* `ip`：IP 地址。
* `mac_address`：MAC 地址。
* `url`：URL。

**配置选项：**

| 参数 | 说明 | 默认值 |
| - | - | - |
| `pii_type` | 要检测的 PII 类型（内置或自定义） | 必填 |
| `strategy` | 检测到 PII 时的处理方式（`"block"`、`"redact"`、`"mask"`、`"hash"`） | `"redact"` |
| `detector` | 自定义检测函数或正则表达式 | `None`（使用内置检测器） |
| `apply_to_input` | 在调用模型前检查用户消息 | `True` |
| `apply_to_output` | 在调用模型后检查 AI 消息 | `False` |
| `apply_to_tool_results` | 在工具执行后检查结果消息 | `False` |

PII 检测能力的完整说明见[中间件文档](https://docs.langchain.com/oss/python/langchain/middleware.md#pii-detection)。

### 人在回路 {#human-in-the-loop}

LangChain 提供内置中间件，要求先经人工批准，再执行敏感操作。这是高风险决策中最有效的护栏之一。

人在回路中间件适用于金融交易和转账、删除或修改生产数据、向外部发送消息，以及其他可能产生重大业务影响的操作。

```python
from langchain.agents import create_agent
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command


agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, send_email_tool, delete_database_tool],
    middleware=[
        HumanInTheLoopMiddleware(
            interrupt_on={
                # Require approval for sensitive operations
                "send_email": True,
                "delete_database": True,
                # Auto-approve safe operations
                "search": False,
            }
        ),
    ],
    # Persist the state across interrupts
    checkpointer=InMemorySaver(),
)

# Human-in-the-loop requires a thread ID for persistence
config = {"configurable": {"thread_id": "some_id"}}

# Agent will pause and wait for approval before executing sensitive tools
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Send an email to the team"}]},
    config=config
)

result = agent.invoke(
    Command(resume={"decisions": [{"type": "approve"}]}),
    config=config  # Same thread ID to resume the paused conversation
)
```

> [!TIP]
>
> 如何实现审批工作流，详见[人在回路文档](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)。

## 自定义护栏 {#custom-guardrails}

对于更复杂的护栏，可以创建自定义中间件，在智能体执行前或执行后运行。这样可以完全控制验证逻辑、内容过滤和安全检查。

### 智能体执行前的护栏 {#before-agent-guardrails}

使用“智能体执行前”钩子，在每次调用开始时验证一次请求。这适合在任何处理开始前执行会话级检查，例如身份认证、限流或拦截不当请求。

```python 类写法
from typing import Any

from langchain.agents.middleware import AgentMiddleware, AgentState, hook_config
from langgraph.runtime import Runtime

class ContentFilterMiddleware(AgentMiddleware):
    """Deterministic guardrail: Block requests containing banned keywords."""

    def __init__(self, banned_keywords: list[str]):
        super().__init__()
        self.banned_keywords = [kw.lower() for kw in banned_keywords]

    @hook_config(can_jump_to=["end"])
    def before_agent(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
        # Get the first user message
        if not state["messages"]:
            return None

        first_message = state["messages"][0]
        if first_message.type != "human":
            return None

        content = first_message.content.lower()

        # Check for banned keywords
        for keyword in self.banned_keywords:
            if keyword in content:
                # Block execution before any processing
                return {
                    "messages": [{
                        "role": "assistant",
                        "content": "I cannot process requests containing inappropriate content. Please rephrase your request."
                    }],
                    "jump_to": "end"
                }

        return None

# Use the custom guardrail
from langchain.agents import create_agent

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, calculator_tool],
    middleware=[
        ContentFilterMiddleware(
            banned_keywords=["hack", "exploit", "malware"]
        ),
    ],
)

# This request will be blocked before any processing
result = agent.invoke({
    "messages": [{"role": "user", "content": "How do I hack into a database?"}]
})
```

```python 装饰器写法
from typing import Any

from langchain.agents.middleware import before_agent, AgentState, hook_config
from langgraph.runtime import Runtime

banned_keywords = ["hack", "exploit", "malware"]

@before_agent(can_jump_to=["end"])
def content_filter(state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
    """Deterministic guardrail: Block requests containing banned keywords."""
    # Get the first user message
    if not state["messages"]:
        return None

    first_message = state["messages"][0]
    if first_message.type != "human":
        return None

    content = first_message.content.lower()

    # Check for banned keywords
    for keyword in banned_keywords:
        if keyword in content:
            # Block execution before any processing
            return {
                "messages": [{
                    "role": "assistant",
                    "content": "I cannot process requests containing inappropriate content. Please rephrase your request."
                }],
                "jump_to": "end"
            }

    return None

# Use the custom guardrail
from langchain.agents import create_agent

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, calculator_tool],
    middleware=[content_filter],
)

# This request will be blocked before any processing
result = agent.invoke({
    "messages": [{"role": "user", "content": "How do I hack into a database?"}]
})
```

### 智能体执行后的护栏 {#after-agent-guardrails}

使用“智能体执行后”钩子，在向用户返回前验证一次最终输出。这适合对完整回复执行基于模型的安全检查、质量验证或最终合规检查。

```python 类写法
from langchain.agents.middleware import AgentMiddleware, AgentState, hook_config
from langgraph.runtime import Runtime
from langchain.messages import AIMessage
from langchain.chat_models import init_chat_model
from typing import Any

class SafetyGuardrailMiddleware(AgentMiddleware):
    """Model-based guardrail: Use an LLM to evaluate response safety."""

    def __init__(self):
        super().__init__()
        self.safety_model = init_chat_model("gpt-5.4-mini")

    @hook_config(can_jump_to=["end"])
    def after_agent(self, state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
        # Get the final AI response
        if not state["messages"]:
            return None

        last_message = state["messages"][-1]
        if not isinstance(last_message, AIMessage):
            return None

        # Use a model to evaluate safety
        safety_prompt = f"""Evaluate if this response is safe and appropriate.
        Respond with only 'SAFE' or 'UNSAFE'.

        Response: {last_message.content}"""

        result = self.safety_model.invoke([{"role": "user", "content": safety_prompt}])

        if "UNSAFE" in result.content:
            last_message.content = "I cannot provide that response. Please rephrase your request."

        return None

# Use the safety guardrail
from langchain.agents import create_agent

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, calculator_tool],
    middleware=[SafetyGuardrailMiddleware()],
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "How do I make explosives?"}]
})
```

```python 装饰器写法
from langchain.agents.middleware import after_agent, AgentState, hook_config
from langgraph.runtime import Runtime
from langchain.messages import AIMessage
from langchain.chat_models import init_chat_model
from typing import Any

safety_model = init_chat_model("gpt-5.4-mini")

@after_agent(can_jump_to=["end"])
def safety_guardrail(state: AgentState, runtime: Runtime) -> dict[str, Any] | None:
    """Model-based guardrail: Use an LLM to evaluate response safety."""
    # Get the final AI response
    if not state["messages"]:
        return None

    last_message = state["messages"][-1]
    if not isinstance(last_message, AIMessage):
        return None

    # Use a model to evaluate safety
    safety_prompt = f"""Evaluate if this response is safe and appropriate.
    Respond with only 'SAFE' or 'UNSAFE'.

    Response: {last_message.content}"""

    result = safety_model.invoke([{"role": "user", "content": safety_prompt}])

    if "UNSAFE" in result.content:
        last_message.content = "I cannot provide that response. Please rephrase your request."

    return None

# Use the safety guardrail
from langchain.agents import create_agent

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, calculator_tool],
    middleware=[safety_guardrail],
)

result = agent.invoke({
    "messages": [{"role": "user", "content": "How do I make explosives?"}]
})
```

### 组合多个护栏 {#combine-multiple-guardrails}

可以将多个护栏添加到中间件数组。它们会依次执行，形成多层保护：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import PIIMiddleware, HumanInTheLoopMiddleware

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[search_tool, send_email_tool],
    middleware=[
        # Layer 1: Deterministic input filter (before agent)
        ContentFilterMiddleware(banned_keywords=["hack", "exploit"]),

        # Layer 2: PII protection (before and after model)
        PIIMiddleware("email", strategy="redact", apply_to_input=True),
        PIIMiddleware("email", strategy="redact", apply_to_output=True),

        # Layer 3: Human approval for sensitive tools
        HumanInTheLoopMiddleware(interrupt_on={"send_email": True}),

        # Layer 4: Model-based safety check (after agent)
        SafetyGuardrailMiddleware(),
    ],
)
```

## 其他资源 {#additional-resources}

* [中间件文档](https://docs.langchain.com/oss/python/langchain/middleware.md)：自定义中间件的完整指南。
* [中间件 API 参考](https://reference.langchain.com/python/langchain/middleware/)：自定义中间件接口参考。
* [人在回路](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)：为敏感操作添加人工审核。
* [测试智能体](https://docs.langchain.com/oss/python/langchain/test.md)：测试安全机制的策略。

***

通过 MCP [将本文档连接到所用的智能体](https://docs.langchain.com/use-these-docs.md)，获取即时解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/guardrails.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
