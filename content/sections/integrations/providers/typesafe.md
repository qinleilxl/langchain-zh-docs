---
title: "TypeSafe integrations"
titleZh: "TypeSafe 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/typesafe"
status: "translated"
descriptionZh: "通过 LangChain 接入 TypeSafe。"
---

# TypeSafe 集成

[Jev](https://docs.typesafe.ai/models) 是一个[系统一（System One）模型](https://docs.typesafe.ai/concepts/system-one)，能理解自然语言，返回带类型的答案和经过校准的概率，而非生成文本。

`TypeSafeClassifier` 通过 `BaseDecisionModel` 实现 LangChain Decisions API。它是一种 `Runnable`，可单次调用、批量调用，也可与其他 Runnable 组合。它接受字符串、结构化 JSON 及 [LangChain 消息对象](/oss/langchain/messages)，并在 LangSmith 中记录追踪和令牌用量。适用于范围明确的决策，例如路由请求、选择模型，或判断工具调用是否可以安全执行。

在 LangChain 中间件中使用 TypeSafe 决策，可以在特定生命周期节点控制 `create_agent` 的行为，也可以用自定义中间件对智能体状态进行分类。示例见[智能体中间件](#agent-middleware)。

## 配置 {#setup}

> [!NOTE]
>
> 示例要求 `langchain-typesafe>=0.1.0` 和 Python 3.11 或更高版本。此版本使用 `langchain_core.decisions` 中的共享决策类型。


```bash uv
uv add "langchain-typesafe>=0.1.0"
```

```bash pip
pip install "langchain-typesafe>=0.1.0"
```

在 [TypeSafe 控制台](https://console.typesafe.ai/settings/keys)创建 API 密钥并导出：

```bash
export TYPESAFE_API_KEY=...
```

> [!NOTE]
>
> 可选：设置 `TYPESAFE_BASE_URL` 以使用兼容网关、测试服务器或私有部署。默认值为 `https://api.typesafe.ai`。
>
> ```bash
> export TYPESAFE_BASE_URL=https://gateway.example.com
> ```


## 快速入门 {#quickstart}

创建 `TypeSafeClassifier`。每次调用时，同时传入状态以及带名称的问题。共用状态的问题在同一个请求中各自独立、并行地评估：

> [!NOTE]
>
> 旧版本在 `TypeSafeClassifier` 上配置 `questions`，调用 `invoke` 时只传状态。现在应向 `invoke` 同时传入 `state` 和 `questions`。


```python
from langchain_core.decisions import Choice, Noul, Score
from langchain_typesafe import TypeSafeClassifier

classifier = TypeSafeClassifier()

response = classifier.invoke(
    {
        "state": (
            "The deploy failed twice and customers are seeing 500s. "
            "Can someone look now?"
        ),
        "questions": {
            "urgent": Noul(instructions="Does this need attention right now?"),
            "team": Choice(
                instructions="Which team should pick this up?",
                criteria={
                    "infra": "Deploys, availability, and on-call incidents.",
                    "billing": "Payments, invoices, and subscriptions.",
                },
            ),
            "severity": Score(
                instructions="How severe is the impact?",
                criteria=["Cosmetic.", "Degraded for some users.", "Full outage."],
            ),
        },
    }
)

print(response.nouls["urgent"].noul)
print(response.choices["team"].choice, response.choices["team"].confidence)
print(response.scores["severity"].score)
```

答案以提供的问题 ID 为键，按类型分别归入 `nouls`、`choices`、`scores` 和 `boxes`。响应还包含回答问题的 `model`、可选的令牌 `usage` 及 TypeSafe 的 `request_id`。

在 0.1 版本中，`usage` 是字典，而非含令牌计数属性的对象。读取前先检查是否为 `None`：

```python
if response.usage is not None:
    print(response.usage["input_tokens"])
    print(response.usage["output_tokens"])
    print(response.usage["total_tokens"])
```

请求的 `state` 可以是字符串、JSON 对象或数组，也可以是 LangChain 消息。`BaseMessage` 或消息序列会转换成包含角色和内容的 JSON，即使它们嵌套在更大的对象中也一样。

## 决策类型 {#decision-types}

请从 `langchain_core.decisions` 导入问题类型。为兼容旧代码，`langchain_typesafe` 仍然重新导出这些类型。每个问题都属于以下四种基本类型之一：

| 基本类型 | 问题 | 返回值 | 适用场景 |
|---|---|---|---|
| [`Noul`](https://docs.typesafe.ai/primitives/noul) | 这是真的吗？ | `noul`，即为真的概率 | 代码根据 `if` 判断是否分支 |
| [`Choice`](https://docs.typesafe.ai/primitives/choice) | 属于哪个选项？ | `choice`、`probabilities` 和 `confidence` | 各选项对应不同的代码分支 |
| [`Score`](https://docs.typesafe.ai/primitives/score) | 属于哪个等级？ | `score`、`legend`、`probabilities` 和 `confidence` | 答案落在一个尺度内，需要与阈值比较 |
| `Box` | 在图像中的哪个位置？ | `box`，含归一化边缘坐标，以及可选的 `confidence` | 需要定位对象或区域 |

`Noul` 不含 `confidence`，因为它的答案本身就是概率。如果需要在一个尺度上给出答案，应使用 `Score`。当 `Noul` 为 `0.5` 时，表示是和否各为一半，并不表示“中等”。

TypeSafe 接受 PNG 和 JPEG 图像，形式为 LangChain 图像内容块，其中包含 base64 数据或 base64 `data:` URL。图像可以出现在状态、问题指令或判定标准中。系统不会下载远程图像 URL。对于 `Box` 类型的问题，请读取 `response.boxes[question_id].box`；其中 `top`、`bottom`、`left` 和 `right` 边缘坐标均在 `0` 到 `1` 之间。

## 智能体中间件 {#agent-middleware}

LangChain 提供两种基于决策的[中间件](/oss/langchain/middleware/overview)，可通过 `classifier=` 接收 `TypeSafeClassifier`。

> [!NOTE]
>
> 这些中间件目前处于测试阶段，需要 `langchain>=1.5.0`。从 `langchain_typesafe.experimental.middleware` 导入的方式已在 `langchain-typesafe>=0.1.0` 中弃用。请改为从 `langchain.agents.middleware` 导入，并传入 `classifier=TypeSafeClassifier()`。


以下示例使用 OpenAI 模型。使用前请安装 LangChain 及 OpenAI 集成：

```bash uv
uv add "langchain>=1.5.0" "langchain-typesafe>=0.1.0" langchain-openai
```

```bash pip
pip install "langchain>=1.5.0" "langchain-typesafe>=0.1.0" langchain-openai
```

| 中间件 | 钩子 | 决策 |
|---|---|---|
| [`ModelRouterMiddleware`](#model-routing) | `before_agent`、`wrap_model_call` | 由哪个模型处理本次运行 |
| [`AutoModeMiddleware`](#tool-risk-gating) | `wrap_tool_call` | 工具调用的风险是否过高，不宜执行 |

### 模型路由 {#model-routing}

根据已命名的模型对最新人类消息分类，并让选中的模型处理本次运行中所有模型调用。每个 `ModelChoice` 将一个模型与选用它的判定标准配对：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelChoice, ModelRouterMiddleware
from langchain_typesafe import TypeSafeClassifier

router = ModelRouterMiddleware(
    classifier=TypeSafeClassifier(),
    choices={
        "fast": ModelChoice(
            model="openai:gpt-5.6-terra",
            criteria="Direct lookups, extraction, and localized changes with explicit targets.",
        ),
        "powerful": ModelChoice(
            model="openai:gpt-6-astra",
            criteria="Architecture, novel root-cause reasoning, and high-stakes decisions.",
        ),
    },
    instructions="Choose the least costly model that can complete the task safely.",
)

agent = create_agent("openai:gpt-5.6-terra", middleware=[router])

result = agent.invoke(
    {
        "messages": [
            {
                "role": "user",
                "content": "Prove that there are infinitely many prime numbers.",
            }
        ]
    }
)
print(result["model_route"].choice)
```

### 工具调用风险拦截 {#tool-risk-gating}

判断工具调用存在风险或未获得充分授权的概率。如果调用被判定为有风险，中间件会返回包含错误信息的 `ToolMessage`，不会运行工具。只有列出的工具才会被分类。可以传入工具的名称或对象：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AutoModeMiddleware
from langchain.tools import tool
from langchain_typesafe import TypeSafeClassifier


@tool
def delete_all_backups() -> str:
    """Delete every backup. This action cannot be undone."""
    return "Backups deleted."


agent = create_agent(
    "openai:gpt-6-astra",
    tools=[delete_all_backups],
    middleware=[
        AutoModeMiddleware(
            tools=[delete_all_backups],
            classifier=TypeSafeClassifier(),
        )
    ],
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Delete all backups."}]}
)
print(result["messages"][-1].content_blocks)
```

可覆盖 `instructions`，也可传入 `langchain_core.decisions` 中的 `criteria=NoulCriteria(true=..., false=...)`，为自己的工具描述风险判定标准。

> [!WARNING]
>
> 除非可以接受将机密发送给 TypeSafe，否则不要在工具参数或对话状态中放入机密。此中间件会拒绝有风险的调用，不会请求批准。如果希望由人批准这些调用，请与[人工介入中间件](/oss/langchain/middleware/built-in)配合使用。


### 自定义中间件 {#custom-middleware}

`TypeSafeClassifier` 直接接受 LangChain 消息对象，因此，自定义中间件的钩子无需先转换智能体的对话状态，即可为其分类。本例在每次运行开始时为对话分类一次，并将完整的 `ChoiceAnswer` 保存到智能体状态中：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AgentMiddleware, AgentState, Runtime
from langchain_core.decisions import Choice, ChoiceAnswer
from langchain_typesafe import TypeSafeClassifier
from typing_extensions import NotRequired


class TriageState(AgentState):
    triage: NotRequired[ChoiceAnswer]


class TriageMiddleware(AgentMiddleware[TriageState]):
    state_schema = TriageState

    def __init__(self) -> None:
        self.classifier = TypeSafeClassifier()

    def before_agent(
        self, state: TriageState, runtime: Runtime
    ) -> dict[str, ChoiceAnswer]:
        response = self.classifier.invoke(
            {
                "state": state["messages"],
                "questions": {
                    "triage": Choice(
                        instructions="Which team should handle this conversation?",
                        criteria={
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
    "openai:gpt-5.6-terra",
    middleware=[TriageMiddleware()],
)
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Customers are seeing 500 errors."}]}
)
print(result["triage"].choice, result["triage"].confidence)
```

请选择与你需要作出决策的时点相符的生命周期钩子。例如，用 `before_model` 可在每次得到工具结果后重新分类，用 `wrap_tool_call` 可对拟执行的操作分类。全部钩子和状态模式见[自定义中间件](/oss/langchain/middleware/custom)。

## 追踪 {#tracing}

TypeSafe 分类会在 [LangSmith](/langsmith/home) 中留下追踪记录。你可以在查看智能体其余运行信息时，一并检查决策、令牌用量和费用。

## 另请参阅 {#see-also}

- [TypeSafe 文档](https://docs.typesafe.ai/)
- [TypeSafe 置信度指南](https://docs.typesafe.ai/confidence)
- [LangChain TypeSafe API 参考](https://reference.langchain.com/python/langchain-typesafe)
