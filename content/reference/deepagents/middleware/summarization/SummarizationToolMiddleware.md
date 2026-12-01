---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware
title: SummarizationToolMiddleware
kind: class
descriptionZh: 提供 compact_conversation 工具，按需压缩会话上下文。
status: translated
qualifiedName: deepagents.middleware.summarization.SummarizationToolMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L2104
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

提供 `compact_conversation` 工具，以手动压缩会话上下文的中间件。

与 `SummarizationMiddleware` 配合使用，复用其摘要引擎（模型、后端和触发阈值），让智能体能够压缩自身的上下文窗口。

此中间件不会自动压缩。只有通过普通工具调用执行 `compact_conversation` 时才会压缩，调用方可以是模型，也可以是显式用户操作（例如 deepagents-code CLI 提供的操作）。

为避免过早压缩，工具执行前会检查 `_is_eligible_for_compaction`，要求报告的用量达到自动摘要触发阈值的约 50%。

工具与自动摘要共享状态键 `_summarization_event`，因此可以协同使用。

若想简化配置，可以使用 `create_summarization_tool_middleware` 一次完成两项设置。

## 签名 {#signature}

```python
SummarizationToolMiddleware(
    self,
    summarization: _DeepAgentsSummarizationMiddleware,
    *,
    system_prompt: str | None = None,
)
```

## 说明和示例 {#description}

**示例：**

```python
from deepagents.middleware.summarization import (
    SummarizationMiddleware,
    SummarizationToolMiddleware,
)

summ = SummarizationMiddleware(model="gpt-5.5", backend=backend)
tool_mw = SummarizationToolMiddleware(summ)

agent = create_deep_agent(middleware=[summ, tool_mw])
```

## 参数 {#parameters}

### `summarization` {#summarization}

类型：`_DeepAgentsSummarizationMiddleware`。必填。

提供摘要引擎的 `SummarizationMiddleware` 实例。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`None`。

提示模型调用 `compact_conversation` 的系统提示词片段。传入 `None` 时不追加这段提示。工具仍会注册且可调用，但若没有其他提示，模型不太可能主动发现它。

## 继承 {#extends}

- `AgentMiddleware`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    summarization: _DeepAgentsSummarizationMiddleware,
    *,
    system_prompt: str | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `summarization` | `_DeepAgentsSummarizationMiddleware` |
| `system_prompt` | `str \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-state_schema-1"></span>[`state_schema: SummarizationState`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware/state_schema)
- <span id="member-system_prompt-2"></span>[`system_prompt: system_prompt`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware/system_prompt)
- <span id="member-tools-3"></span>[`tools: list[BaseTool]`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware/tools)

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware/wrap_model_call)：加入提示，提醒模型在长会话中考虑提前调用 `compact_conversation`。只更新提示词，不自动执行该工具。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware/awrap_model_call)：异步加入提示，提醒模型在长会话中考虑提前调用 `compact_conversation`。只更新提示词，不自动执行该工具。
