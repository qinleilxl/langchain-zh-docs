---
title: "OpenAI Decisions integration"
titleZh: "OpenAI Decisions 集成"
source: "https://docs.langchain.com/oss/python/integrations/decision_models/openai"
status: "translated"
descriptionZh: "在 LangChain Python 中使用 OpenAIDecisions 接入原生 OpenAI Decisions API。"
---

# OpenAI Decisions 集成

[OpenAI Decisions API](https://developers.openai.com/api/docs/guides/decisions) 读取自然语言和图片，返回带类型的答案和经过校准的概率，而不是生成文本。

`OpenAIDecisions` 将这些决策封装为 LangChain `Runnable`，可以单次调用、批量运行，也能与其他 Runnable 组合。它接受字符串、结构化 JSON 和 [LangChain 消息对象](/oss/langchain/messages)，并在 LangSmith 中记录追踪和 token 用量。适合用来做具体决策，例如路由请求、选择模型，或判断工具调用能否安全执行。

若要通过其他提供商也实现了的 LangChain 标准决策模型接口使用 OpenAI 决策，请使用 [`OpenAIClassifier`](/oss/integrations/decision_models/openai_classifier)。

可以在 LangChain 中间件中用 OpenAI 决策控制 `create_agent` 在特定生命周期节点的行为，例如在自定义中间件中对智能体状态进行分类。参见[智能体中间件](#agent-middleware)中的示例。

> [!NOTE]
> `OpenAIDecisions` 及其中间件处于 Beta 阶段，需要 `langchain-openai>=1.7.0`。其 API 可能变更，恕不另行通知。

## 安装与配置 {#setup}

```bash uv
uv add "langchain-openai>=1.7.0"
```

```bash pip
pip install "langchain-openai>=1.7.0"
```

在 [OpenAI 控制台](https://platform.openai.com/api-keys)创建 API 密钥，并将其导出为环境变量：

```bash
export OPENAI_API_KEY=...
```

> [!NOTE]
> 可选：设置 `OPENAI_BASE_URL`，使用兼容网关或测试服务器。默认使用 OpenAI API 端点。
>
> ```bash
> export OPENAI_BASE_URL=https://gateway.example.com/v1
> ```
>
> 若要通过 [LangSmith LLM 网关](/langsmith/llm-gateway-decision-models#use-openai-decision-models)发送请求，请设置 `LANGSMITH_GATEWAY=true`。使用 `LANGSMITH_GATEWAY_API_KEY` 或 `LANGSMITH_API_KEY` 对网关请求进行身份验证：
>
> ```bash
> export LANGSMITH_GATEWAY=true
> export LANGSMITH_API_KEY=...
> ```

## 快速开始 {#quickstart}

使用一个决策模型创建 `OpenAIDecisions` 实例，每次调用时一起传入输入和带名称的问题。共享输入的问题会在同一个请求中作答：

```python
from langchain_openai.decisions import (
    Choice,
    Level,
    OpenAIDecisions,
    Predicate,
    Score,
)

decisions = OpenAIDecisions(model="gpt-6-luna")

response = decisions.invoke(
    {
        "input": (
            "The deploy failed twice and customers are seeing 500s. "
            "Can someone look now?"
        ),
        "questions": {
            "urgent": Predicate(instructions="Does this need attention right now?"),
            "team": Choice(
                instructions="Which team should pick this up?",
                choices={
                    "infra": "Deploys, availability, and on-call incidents.",
                    "billing": "Payments, invoices, and subscriptions.",
                },
            ),
            "severity": Score(
                instructions="How severe is the impact?",
                levels=[
                    "Cosmetic",
                    Level(label="Degraded", description="Degraded for some users."),
                    Level(label="Outage", description="Full outage."),
                ],
            ),
        },
    }
)

print(response.predicates["urgent"].probability)
print(response.choices["team"].choice, response.choices["team"].confidence)
print(response.scores["severity"].score)
```

答案以你提供的问题名称为键，并按类型分别放在 `predicates`、`choices`、`scores` 和 `refusals` 中。响应还包含实际作答的 `model`、token `usage` 和 OpenAI 的 `request_id`。

请求中的 `input` 可以是字符串、JSON 对象或数组，或者 LangChain 消息。字符串和 `HumanMessage` 对象（包括文本和 Base64 图片内容）以原生形式发送。其他输入，例如带有系统、AI 或工具消息的对话，或者 JSON 对象，会作为一条用户消息中的 JSON 文本发送；Base64 图片仍保留在原位置，作为图片内容片段。

## 决策类型 {#decision-types}

每个问题属于以下三种类型之一：

| 类型 | 问题 | 返回 | 适用场景 |
|---|---|---|---|
| `Predicate` | 这是真的吗？ | `probability`，即答案为“是”的概率 | 代码通过 `if` 作分支 |
| `Choice` | 应选择哪个选项？ | `choice`、`probabilities` 和 `confidence` | 不同选项对应不同代码路径 |
| `Score` | 属于哪个等级？ | `score`、`legend`、`probabilities` 和 `confidence` | 答案分布在连续尺度上，需要与阈值比较 |

只有 `Predicate` 没有 `confidence`，因为概率本身就是答案。需要衡量程度时应当使用 `Score`，而不是 `Predicate`：`0.5` 的概率表示是与否的可能性相等，并不代表“适中”。

`Score` 的等级从低到高排序，从 `0` 开始编号。可以传入纯字符串来定义只含标签的等级，也可以传入带 `label` 和 `description` 的 `Level`。`score` 是按概率加权计算的等级索引平均值，可能落在两个等级之间；`legend` 将每个索引映射到相应标签。

模型拒答某个问题时，不会给出带类型的答案，而会在 `refusals` 中给出 `RefusalAnswer`。如果可能出现拒答，读取带类型的答案前请先检查键是否存在。

## 智能体中间件 {#agent-middleware}

这个包包含两个 Beta [中间件](/oss/langchain/middleware/overview)，分别在智能体需要决策时使用 OpenAI 决策。从 `langchain_openai.middleware` 导入；使用前，请在安装 OpenAI 集成的同时安装 `langchain`：

```bash uv
uv add langchain "langchain-openai>=1.7.0"
```

```bash pip
pip install langchain "langchain-openai>=1.7.0"
```

| 中间件 | 钩子 | 决策 |
|---|---|---|
| [`OpenAIModelRouterMiddleware`](#model-routing) | `before_agent`、`wrap_model_call` | 由哪个模型处理此次运行 |
| [`OpenAIAutoModeMiddleware`](#tool-risk-gating) | `wrap_tool_call` | 工具调用的风险是否过高，因而不能运行 |

两个中间件都需要指定 `model`：可以是决策模型名称，也可以是已配置的 `OpenAIDecisions` 实例。

### 模型路由 {#model-routing}

根据最新一条人类消息在你指定的模型之间分类，并让此次运行中的每次模型调用都使用选中的模型。每个 `ModelChoice` 由一个模型和选择它的标准组成：

```python
from langchain.agents import create_agent
from langchain_openai.middleware import ModelChoice, OpenAIModelRouterMiddleware

router = OpenAIModelRouterMiddleware(
    choices={
        "fast": ModelChoice(
            model="openai:gpt-6-luna",
            criteria="Direct lookups, extraction, and localized changes with explicit targets.",
        ),
        "powerful": ModelChoice(
            model="openai:gpt-6-sol",
            criteria="Architecture, novel root-cause reasoning, and high-stakes decisions.",
        ),
    },
    instructions="Choose the least costly model that can complete the task safely.",
    model="gpt-6-luna",
)

agent = create_agent("openai:gpt-6-luna", middleware=[router])

result = agent.invoke(
    {
        "messages": [
            {
                "role": "user",
                "content": (
                    "Design a Byzantine fault tolerant consensus protocol and "
                    "prove its safety and liveness properties."
                ),
            }
        ]
    }
)
print(result["model_route"]["choice"])
```

答案以映射的形式存储在智能体状态的 `model_route` 下，包含 `choice`、`probabilities` 和 `confidence`。模型拒答，或者状态中没有人类消息时，`model_route` 为 `None`，模型调用会使用智能体原本配置的模型。

### 拦截有风险的工具调用 {#tool-risk-gating}

评估工具调用有风险或授权不足的概率。概率达到 `0.5` 时，返回包含错误的 `ToolMessage`，不执行工具。只对你列出的工具做分类，可以传入工具名称或工具对象：

```python
from langchain.agents import create_agent
from langchain.tools import tool
from langchain_openai.middleware import OpenAIAutoModeMiddleware


@tool
def delete_all_backups() -> str:
    """Delete every backup. This action cannot be undone."""
    return "Backups deleted."


agent = create_agent(
    "openai:gpt-6-sol",
    tools=[delete_all_backups],
    middleware=[
        OpenAIAutoModeMiddleware(tools=[delete_all_backups], model="gpt-6-luna")
    ],
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Delete all backups."}]}
)
print(result["messages"][-1].text)
```

覆盖 `instructions` 来描述你自己的工具有哪些风险。中间件在失败时默认阻止执行：拒答会拦截调用；API 错误会向上传播，不会执行工具。

> [!WARNING]
> 别把秘密信息放进工具参数或对话状态，除非允许发送给 OpenAI。此中间件会拒绝有风险的调用，不会发起审批。如果需要由人审批，请搭配[人工介入中间件](/oss/langchain/middleware/built-in)。

### 自定义中间件 {#custom-middleware}

`OpenAIDecisions` 直接接受 LangChain 消息对象，自定义中间件钩子无需先转换格式，就能对智能体的对话状态进行分类。此示例在每次运行开始时分类一次，把完整的 `ChoiceAnswer` 保存在智能体状态中：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AgentMiddleware, AgentState, Runtime
from langchain_openai.decisions import Choice, ChoiceAnswer, OpenAIDecisions
from typing_extensions import NotRequired


class TriageState(AgentState):
    triage: NotRequired[ChoiceAnswer]


class TriageMiddleware(AgentMiddleware[TriageState]):
    state_schema = TriageState

    def __init__(self) -> None:
        self.decisions = OpenAIDecisions(model="gpt-6-luna")

    def before_agent(
        self, state: TriageState, runtime: Runtime
    ) -> dict[str, ChoiceAnswer]:
        response = self.decisions.invoke(
            {
                "input": state["messages"],
                "questions": {
                    "triage": Choice(
                        instructions="Which team should handle this conversation?",
                        choices={
                            "billing": "Payments, invoices, and subscriptions.",
                            "infra": "Deploys, availability, and incidents.",
                            "other": "Requests that belong to another team.",
                        },
                    )
                },
            }
        )
        return {"triage": response.choices["triage"]}


agent = create_agent(
    "openai:gpt-6-luna",
    middleware=[TriageMiddleware()],
)
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Customers are seeing 500 errors."}]}
)
print(result["triage"].choice, result["triage"].confidence)
```

选用符合决策时机的生命周期钩子。例如，用 `before_model` 在每次工具结果返回后重新分类，或用 `wrap_tool_call` 对拟执行的操作分类。全部钩子和状态使用方式见[自定义中间件](/oss/langchain/middleware/custom)。

## 追踪 {#tracing}

OpenAI 决策会记录在 [LangSmith](/langsmith/home)。可以把决策结果和 token 用量与智能体的其他运行记录一起查看。

## 另请参阅 {#see-also}

- [OpenAI Decisions 指南](https://developers.openai.com/api/docs/guides/decisions)
- [OpenAIClassifier 集成](/oss/integrations/decision_models/openai_classifier)
- [OpenAI 中间件](/oss/integrations/middleware/openai)
- [OpenAI 提供商概览](/oss/integrations/providers/openai)
- [LangChain OpenAI API 参考](https://reference.langchain.com/python/langchain-openai)
