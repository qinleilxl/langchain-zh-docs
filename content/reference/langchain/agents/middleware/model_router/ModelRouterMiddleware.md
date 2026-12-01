---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware"
title: "ModelRouterMiddleware"
qualifiedName: "langchain.agents.middleware.model_router.ModelRouterMiddleware"
descriptionZh: "根据决策模型的 `Choice` 回答选择智能体使用的模型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py#L71"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

根据决策模型的 `Choice` 回答选择智能体使用的模型。

智能体每次运行前，中间件只对最新的用户消息分类一次。它会把完整的 `ChoiceAnswer` 写入智能体状态，随后该次运行中的所有模型调用都使用选中的标签。保留完整回答，可在状态和追踪中查看概率与置信度。如果分类器失败，错误会向上传递并终止运行，不会静默改用其他模型。

**测试版**

此中间件目前处于测试阶段，其 API 可能在不另行通知的情况下变更。

## 签名 {#signature}

```python
ModelRouterMiddleware(
    *,
    choices: Mapping[str, ModelChoice],
    instructions: Content,
    classifier: BaseDecisionModel,
)
```

## 说明 {#description}

<details>
<summary>按任务对智能体调用进行路由</summary>

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelChoice, ModelRouterMiddleware

router = ModelRouterMiddleware(
    choices={
        "fast": ModelChoice(
            model="openai:gpt-5-mini",
            criteria="Simple, well-scoped tasks.",
        ),
        "powerful": ModelChoice(
            model=powerful_model,
            criteria="Complex tasks requiring deeper reasoning.",
        ),
    },
    instructions="Choose the least costly model suited to the task.",
    classifier=classifier,
)
agent = create_agent("openai:gpt-5-mini", middleware=[router])
```

</details>

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="choices"></span>`choices` | `Mapping[str, ModelChoice]` | 是 | 带名称的候选模型。每个选项包含一个 LangChain 模型实例或模型字符串，以及选用它的标准。 |
| <span id="instructions"></span>`instructions` | `Content` | 是 | 分类器选择路由时应遵循的指令。 |
| <span id="classifier"></span>`classifier` | `BaseDecisionModel` | 是 | 用于选择路由的决策模型。 |

## 继承关系 {#extends}

- `AgentMiddleware[_ModelRouterState]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    choices: Mapping[str, ModelChoice],
    instructions: Content,
    classifier: BaseDecisionModel,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `choices` | `Mapping[str, ModelChoice]` |
| `instructions` | `Content` |
| `classifier` | `BaseDecisionModel` |

## 属性 {#properties}

- <span id="member-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/state_schema)：模型路由中间件的状态模式，使用 `_ModelRouterState` 保存路由结果。
- <span id="member-trace_policy-1"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/trace_policy)：此中间件的追踪策略，通过 `omit_payload` 省略追踪输入的载荷。
- <span id="member-config-2"></span>[`config`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/config)：经过校验的模型路由配置，包含候选模型和分类指令。
- <span id="member-models-3"></span>[`models`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/models)：按路由标签索引的聊天模型映射。实例化时会加载以字符串提供的模型。
- <span id="member-classifier-4"></span>[`classifier`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/classifier)：负责根据任务选择路由的决策模型。

## 方法 {#methods}

- <span id="member-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/before_agent)：对最新任务进行分类，并保存完整的路由结果。
- <span id="member-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/abefore_agent)：异步对最新任务进行分类，并保存路由结果。
- <span id="member-wrap_model_call-2"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/wrap_model_call)：将同步模型调用转发给选中的模型。
- <span id="member-awrap_model_call-3"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware/awrap_model_call)：将异步模型调用转发给选中的模型。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-tools-0"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-transformers-1"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-2"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_model-0"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-1"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-after_model-2"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)
- <span id="inherited-AgentMiddleware-aafter_model-3"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)
- <span id="inherited-AgentMiddleware-after_agent-4"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-5"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-6"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-7"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [Google Gemini Decisions 集成](https://docs.langchain.com/oss/python/integrations/decision_models/google_generative_ai)
- [TypeSafe 集成](https://docs.langchain.com/oss/python/integrations/providers/typesafe)
