---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware"
title: "PIIMiddleware"
qualifiedName: "langchain.agents.middleware.pii.PIIMiddleware"
descriptionZh: "检测并处理对话中的个人身份信息（PII）。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L513"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检测并处理对话中的个人身份信息（PII）。

此中间件可以检测常见的 PII 类型，并按配置的策略处理。它可以检查用户输入和智能体输出中的电子邮件地址、信用卡号、IP 地址、MAC 地址和 URL。

内置 PII 类型：

- `email`：电子邮件地址
- `credit_card`：信用卡号（使用 Luhn 算法校验）
- `ip`：IP 地址（使用 Python 标准库校验）
- `mac_address`：MAC 地址
- `url`：URL（支持 `http`、`https` 以及不带协议的 URL）

处理策略：

- `block`：检测到 PII 时抛出异常
- `redact`：使用 `[REDACTED_TYPE]` 占位符替换 PII
- `mask`：遮盖部分 PII，例如将信用卡号显示为 `****-****-****-1234`
- `hash`：用确定性哈希替换 PII，例如 `<email_hash:a1b2c3d4>`

如何选择处理策略：

| 策略 | 是否保留身份关联？ | 适用场景 |
| -------- | ------------------- | --------------------------------------- |
| `block` | 不适用 | 完全避免处理 PII |
| `redact` | 否 | 一般合规要求、日志脱敏 |
| `mask` | 否 | 便于人工阅读、客服界面 |
| `hash` | 是（使用假名标识） | 统计分析、调试 |

## 签名 {#signature}

```python
PIIMiddleware(
    pii_type: Literal['email', 'credit_card', 'ip', 'mac_address', 'url'] | str,
    *,
    strategy: Literal['block', 'redact', 'mask', 'hash'] = 'redact',
    detector: Callable[[str], list[PIIMatch]] | str | None = None,
    apply_to_input: bool = True,
    apply_to_output: bool = False,
    apply_to_tool_results: bool = False,
)
```

## 说明 {#description}

**示例**

```python
from langchain.agents.middleware import PIIMiddleware
from langchain.agents import create_agent

# Redact all emails in user input
agent = create_agent(
    "openai:gpt-5.5",
    middleware=[
        PIIMiddleware("email", strategy="redact"),
    ],
)

# Use different strategies for different PII types
agent = create_agent(
    "openai:gpt-5.5",
    middleware=[
        PIIMiddleware("credit_card", strategy="mask"),
        PIIMiddleware("url", strategy="redact"),
        PIIMiddleware("ip", strategy="hash"),
    ],
)

# Custom PII type with regex
agent = create_agent(
    "openai:gpt-5.5",
    middleware=[
        PIIMiddleware("api_key", detector=r"sk-[a-zA-Z0-9]{32}", strategy="block"),
    ],
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="pii_type"></span>`pii_type` | `Literal['email', 'credit_card', 'ip', 'mac_address', 'url'] \| str` | 是 | 要检测的 PII 类型。可以使用内置类型（`email`、`credit_card`、`ip`、`mac_address` 或 `url`），也可以使用自定义类型名称。 |
| <span id="strategy"></span>`strategy` | `Literal['block', 'redact', 'mask', 'hash']` | 否 | 检测到 PII 后的处理方式：`block` 抛出 `PIIDetectionError`；`redact` 使用 `[REDACTED_TYPE]` 占位符替换敏感片段；`mask` 只显示最后几个字符；`hash` 使用确定性哈希替换，格式为 `<type_hash:digest>`。默认值：`'redact'`。 |
| <span id="detector"></span>`detector` | `Callable[[str], list[PIIMatch]] \| str \| None` | 否 | 自定义检测函数或正则表达式。提供 `Callable` 时，函数接收内容字符串并返回 `PIIMatch` 对象列表；提供 `str` 时，将它用作匹配 PII 的正则表达式；设为 `None` 时，使用 `pii_type` 对应的内置检测器。默认值：`None`。 |
| <span id="apply_to_input"></span>`apply_to_input` | `bool` | 否 | 是否在调用模型前检查用户消息。默认值：`True`。 |
| <span id="apply_to_output"></span>`apply_to_output` | `bool` | 否 | 是否在调用模型后检查 AI 消息。设为 `True` 时，还会安装流转换器，在智能体对外传输各类数据时即时脱敏：<br><br>- 流式 AI 文本增量：类型为 `text-delta` 的 `content-block-delta`。<br>- 流式工具调用参数：类型为 `tool-call-delta` 的 `content-block-delta`、包含 `tool_call_chunk` 或 `server_tool_call_chunk` 字段的 `block-delta`，以及在 `content-block-finish` 上发送的最终 `tool_call` 内容块。<br>- `tools` 通道上的工具执行事件：`tool-started.input`、`tool-output-delta`、`tool-finished.output` 和 `tool-error.message`。<br>- `values` 通道上的状态快照：遍历消息列表，在每条消息的副本上对 `.content` 脱敏。原状态不会因此改变，`before_model` 和 `after_model` 可分别处理。<br><br>实际负责状态脱敏的是 `after_model`（若启用 `apply_to_tool_results`，还包括 `before_model`）。流转换器则确保通过 `astream_events(version="v3")` 或 `run.messages`、`run.tool_calls`、`run.values` 读取数据时，不会收到流中原始的 PII。默认值：`False`。 |
| <span id="apply_to_tool_results"></span>`apply_to_tool_results` | `bool` | 否 | 是否在工具执行结束后检查工具结果消息。默认值：`False`。 |

## 继承关系 {#extends}

- `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    pii_type: Literal['email', 'credit_card', 'ip', 'mac_address', 'url'] | str,
    *,
    strategy: Literal['block', 'redact', 'mask', 'hash'] = 'redact',
    detector: Callable[[str], list[PIIMatch]] | str | None = None,
    apply_to_input: bool = True,
    apply_to_output: bool = False,
    apply_to_tool_results: bool = False,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `pii_type` | `Literal['email', 'credit_card', 'ip', 'mac_address', 'url'] \| str` |
| `strategy` | `Literal['block', 'redact', 'mask', 'hash']` |
| `detector` | `Callable[[str], list[PIIMatch]] \| str \| None` |
| `apply_to_input` | `bool` |
| `apply_to_output` | `bool` |
| `apply_to_tool_results` | `bool` |

## 异常 {#raises}

- `ValueError`：`pii_type` 不是内置类型且未提供检测器时抛出。

## 属性 {#properties}

- <span id="member-apply_to_input-0"></span>[`apply_to_input`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/apply_to_input)：是否在调用模型前检查用户输入中的个人身份信息（PII）。
- <span id="member-apply_to_output-1"></span>[`apply_to_output`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/apply_to_output)：是否检查模型输出中的 PII。启用后，中间件还会给对外流式事件安装脱敏转换器。
- <span id="member-apply_to_tool_results-2"></span>[`apply_to_tool_results`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/apply_to_tool_results)：是否检查工具结果消息中的 PII。
- <span id="member-pii_type-3"></span>[`pii_type`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/pii_type)：要检测的个人身份信息类型，可使用内置类型，也可为自定义规则命名。
- <span id="member-strategy-4"></span>[`strategy`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/strategy)：检测到 PII 时采用的处理策略，例如阻止、替换、部分遮盖或使用确定性哈希。
- <span id="member-detector-5"></span>[`detector`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/detector)：此中间件使用的检测函数，由内置类型或调用方提供的检测规则解析得到。
- <span id="member-transformers-6"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/transformers)：中间件注册的流转换器。启用 `apply_to_output` 时，转换器会在事件传递给下游前对内容脱敏。
- <span id="member-name-7"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/name)：中间件实例的名称，格式为类名后跟方括号括起的 PII 类型。

## 方法 {#methods}

- <span id="member-before_model-0"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/before_model)：在调用模型前检查用户消息和工具结果中的 PII。
- <span id="member-abefore_model-1"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/abefore_model)：在调用模型前异步检查用户消息和工具结果中的 PII。
- <span id="member-after_model-2"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/after_model)：在模型调用完成后检查 AI 消息中的 PII。
- <span id="member-aafter_model-3"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/aafter_model)：在模型调用完成后异步检查 AI 消息中的 PII。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)
- <span id="inherited-AgentMiddleware-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-trace_policy-2"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-wrap_model_call-2"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)
- <span id="inherited-AgentMiddleware-awrap_model_call-3"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)
- <span id="inherited-AgentMiddleware-after_agent-4"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-5"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-6"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-7"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [事件流](https://docs.langchain.com/oss/python/langchain/event-streaming)
- [部署到生产环境](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [防护机制](https://docs.langchain.com/oss/python/langchain/guardrails)
- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
