---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware"
title: "AutoModeMiddleware"
qualifiedName: "langchain.agents.middleware.auto_mode.AutoModeMiddleware"
descriptionZh: "使用决策模型允许低风险的工具调用，阻止有风险的调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/auto_mode.py#L64"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

使用决策模型允许低风险的工具调用，阻止有风险的调用。

执行前，中间件拦截显式配置的工具调用，并通过一个 `Noul` 问题估计调用存在风险或授权不足的概率。概率低于 0.5 时照常执行；达到或超过 0.5 时返回错误 `ToolMessage`，不调用工具处理程序。不在 `tools` 中的工具不参与分类。

分类器接收拟执行的工具调用、工具说明以及最近最多 30 条消息。分类失败时，异常向上传播，工具处理程序不会运行。此中间件只负责阻止调用，不会发起人工审批。

**测试版**

此中间件目前处于测试阶段，其 API 可能在不另行通知的情况下变更。

## 签名 {#signature}

```python
AutoModeMiddleware(
    *,
    tools: Sequence[str | BaseTool],
    instructions: str = _DEFAULT_INSTRUCTIONS,
    criteria: NoulCriteria | None = None,
    classifier: BaseDecisionModel,
)
```

## 说明 {#description}

<details>
<summary>自定义判定标准</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AutoModeMiddleware
from langchain_core.decisions import NoulCriteria

auto_mode = AutoModeMiddleware(
    tools=[delete_file],
    criteria=NoulCriteria(
        true="The call writes, deletes, publishes, or changes access.",
        false="The call only reads public or user-provided data.",
    ),
    classifier=classifier,
)
agent = create_agent(
    model,
    tools=[read_file, delete_file],
    middleware=[auto_mode],
)
```

</details>

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="tools"></span>`tools` | `Sequence[str \| BaseTool]` | 是 | 执行前需要分类的工具名称或 `BaseTool` 实例。未列出的工具会直接交给处理程序，不进行分类。 |
| <span id="instructions"></span>`instructions` | `str` | 否 | 发送给决策模型的分类指令。默认值：`_DEFAULT_INSTRUCTIONS`。 |
| <span id="criteria"></span>`criteria` | `NoulCriteria \| None` | 否 | 可选的判定标准，用于说明何时阻止调用、何时允许调用。默认值：`None`。 |
| <span id="classifier"></span>`classifier` | `BaseDecisionModel` | 是 | 用于对工具调用进行分类的决策模型。 |

## 继承关系 {#extends}

- `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    tools: Sequence[str | BaseTool],
    instructions: str = _DEFAULT_INSTRUCTIONS,
    criteria: NoulCriteria | None = None,
    classifier: BaseDecisionModel,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `tools` | `Sequence[str \| BaseTool]` |
| `instructions` | `str` |
| `criteria` | `NoulCriteria \| None` |
| `classifier` | `BaseDecisionModel` |

## 异常 {#raises}

- `pydantic.ValidationError`：工具配置无效时抛出。

**说明：** 这是按配置生效的风险分类，并非工具权限管理的替代方案。对于需要人工审批的操作，可另行使用人工参与审查中间件。

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/trace_policy)：在中间件追踪中省略对话上下文和工具参数。
- <span id="member-config-1"></span>[`config`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/config)：经校验的 Auto Mode 配置，包含需要分类的工具、分类指令和判定标准。
- <span id="member-classifier-2"></span>[`classifier`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/classifier)：用于判断拟执行工具调用风险的决策模型。

## 方法 {#methods}

- <span id="member-wrap_tool_call-0"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/wrap_tool_call)：执行低风险的工具调用，或返回调用被阻止的错误结果。
- <span id="member-awrap_tool_call-1"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/awrap_tool_call)：异步执行低风险的工具调用，或返回调用被阻止的结果。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)
- <span id="inherited-AgentMiddleware-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-transformers-2"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-3"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)
- <span id="inherited-AgentMiddleware-wrap_model_call-6"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)
- <span id="inherited-AgentMiddleware-awrap_model_call-7"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)
- <span id="inherited-AgentMiddleware-after_agent-8"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-9"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [Google Gemini Decisions 集成](https://docs.langchain.com/oss/python/integrations/decision_models/google_generative_ai)
- [TypeSafe 集成](https://docs.langchain.com/oss/python/integrations/providers/typesafe)
