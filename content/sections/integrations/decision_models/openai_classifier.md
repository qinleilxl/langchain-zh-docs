---
title: "OpenAIClassifier integration"
titleZh: "OpenAIClassifier 集成"
source: "https://docs.langchain.com/oss/python/integrations/decision_models/openai_classifier"
status: "translated"
descriptionZh: "在 LangChain Python 中通过统一决策模型接口使用 OpenAIClassifier。"
---

# OpenAIClassifier 集成

`OpenAIClassifier` 通过 LangChain 的标准 `BaseDecisionModel` 接口调用 [OpenAI Decisions API](https://developers.openai.com/api/docs/guides/decisions)，回答带类型的问题。它与 [`TypeSafeClassifier`](/oss/integrations/providers/typesafe) 等其他决策模型共用问题和响应类型，因此更换提供商时无需改动应用代码，也可以将其传给基于决策模型的 LangChain [智能体中间件](#agent-middleware)。

`OpenAIClassifier` 是一个 `Runnable`，可以单次调用、批量运行，也可以与其他 Runnable 组合。它接受字符串、结构化 JSON、[LangChain 消息对象](/oss/langchain/messages)和图片，并在 LangSmith 中记录追踪和 token 用量。

`OpenAIClassifier` 采用通用的 `BaseDecisionModel` 接口，因此未覆盖 Decisions API 的全部功能。例如，Decisions API 可以逐题拒答，而 `OpenAIClassifier` 遇到任何一道题被拒答时会抛出 `ModelRefusalError`，并丢弃其余答案。如果需要使用完整的 OpenAI 请求与响应格式，请改用 [`OpenAIDecisions`](/oss/integrations/decision_models/openai)。

> [!NOTE]
> `OpenAIClassifier` 处于 Beta 阶段，需要 `langchain-openai>=1.8.0`。其 API 可能变更，恕不另行通知。

## 安装与配置 {#setup}

```bash uv
uv add "langchain-openai>=1.8.0"
```

```bash pip
pip install "langchain-openai>=1.8.0"
```

在 [OpenAI 控制台](https://platform.openai.com/api-keys)创建 API 密钥，并将其导出为环境变量：

```bash
export OPENAI_API_KEY=...
```

> [!NOTE]
> 可选：设置 `OPENAI_API_BASE` 或 `OPENAI_BASE_URL`，使用兼容网关或测试服务器。默认使用 OpenAI API 端点；两者同时设置时，`OPENAI_API_BASE` 优先。
>
> ```bash
> export OPENAI_API_BASE=https://gateway.example.com/v1
> ```

## 快速开始 {#quickstart}

使用一个决策模型创建 `OpenAIClassifier`，每次调用时一起传入状态和带名称的问题。共享状态的问题会在同一个请求中作答：

```python
from langchain_core.decisions import Choice, Noul, NoulCriteria, Score
from langchain_openai.decisions import OpenAIClassifier

classifier = OpenAIClassifier(model="gpt-6-luna")

response = classifier.invoke(
    {
        "state": "The blue mug I ordered arrived cracked. Fix this today!",
        "questions": {
            "damaged": Noul(
                instructions="Did the item arrive damaged?",
                criteria=NoulCriteria(true="The item is broken, cracked, or dented."),
            ),
            "department": Choice(
                instructions="Which team should handle this request?",
                criteria={
                    "billing": "Payment or refund questions.",
                    "shipping": "Delivery problems or damaged items.",
                    "other": None,
                },
            ),
            "frustration": Score(
                instructions="How frustrated does the customer appear?",
                criteria=["Calm.", "Concerned but civil.", "Very angry."],
            ),
        },
    }
)

print(response.nouls["damaged"].noul)
print(response.choices["department"].choice, response.choices["department"].confidence)
print(response.scores["frustration"].score)
```

答案以你提供的问题名称为键，并按类型分别放在 `nouls`、`choices` 和 `scores` 中；也可以从 `answers` 读取全部答案。响应还包含实际作答的 `model`、OpenAI 的 `request_id` 和 token `usage`。

`usage` 是一个字典；若 API 没有返回用量，则为 `None`。读取之前请先检查：

```python
if response.usage is not None:
    print(response.usage["input_tokens"])
    print(response.usage["output_tokens"])
    print(response.usage["total_tokens"])
```

`Noul`、`ClassifierResponse` 等问题和响应类型来自 `langchain_core.decisions`。

## 问题类型 {#question-types}

每个问题属于以下三种类型之一：

| 类型 | 问题 | 返回 | 适用场景 |
|---|---|---|---|
| `Noul` | 这是真的吗？ | `noul`，即答案为“是”的概率 | 代码通过 `if` 作分支 |
| `Choice` | 应选择哪个选项？ | `choice`、`probabilities` 和 `confidence` | 不同选项对应不同代码路径 |
| `Score` | 属于哪个等级？ | `score`、`legend`、`probabilities` 和 `confidence` | 答案分布在连续尺度上，需要与阈值比较 |

- **`Noul`**：作为 `predicate` 问题发送给 API。接近 `0.5` 表示不确定，而不是“适中”。需要衡量程度时请用 `Score`。谓词没有描述各个结果的专门字段，因此 `OpenAIClassifier` 会把 `criteria` 转成文本追加到指令。答案没有 `confidence`，因为概率本身就是答案。
- **`Choice`**：将每个标签映射到一段说明；无需说明时可映射到 `None`。至少需要两个标签。选项无法覆盖所有输入时，请加一个 `other` 标签。结果含各标签的 `probabilities` 和独立的 `confidence` 分数。用应用中已标注的样本设定阈值。
- **`Score`**：等级从低到高排序，从 `0` 开始编号。`score` 是按概率加权计算的等级索引平均值，可能落在两个等级之间；`legend` 把每个索引映射到你提供的等级。答案还含各等级的 `probabilities` 和独立的 `confidence` 分数。

指令可为文本、结构化 JSON，也可包含图片。评判标准只接受文本或结构化 JSON；如果标准里有媒体内容块，就会抛出 `ValueError`。

`langchain_core.decisions` 还定义了 `Box` 问题类型，用于定位图片中的对象。OpenAI Decisions API 不支持它；请求中包含 `Box` 时，`OpenAIClassifier` 会抛出 `ValueError`。

## 状态 {#state}

`state` 可以是字符串、JSON 对象或数组，或者 LangChain 消息：

- **字符串**：原样发送。
- **LangChain 消息**：状态根层的一条或多条消息会作为原生 Decisions API 输入。人类、系统、AI 和工具消息保留各自的角色；工具调用和结果作为函数调用项发送。
- **JSON 对象和数组**：编码为 JSON，在单条用户消息中发送。嵌在对象或数组中的消息会转为 JSON。

要对包含工具调用的智能体对话分类，把消息作为状态传入：

```python
from langchain.messages import AIMessage, HumanMessage, ToolMessage

response = classifier.invoke(
    {
        "state": [
            HumanMessage("Where is my order?"),
            AIMessage(
                "",
                tool_calls=[
                    {"name": "track_order", "args": {"id": "A1"}, "id": "call_1"}
                ],
            ),
            ToolMessage("Delivered yesterday.", tool_call_id="call_1"),
            AIMessage("It was delivered yesterday."),
            HumanMessage("It arrived smashed to pieces."),
        ],
        "questions": {
            "damaged": Noul(instructions="Did the item arrive damaged?"),
        },
    }
)
```

消息支持文本和图片。图片可以用 Base64 数据或公开的 `http`、`https` 地址。文件或音频内容会引发 `ValueError`，系统消息只接受文本。需要对图片分类时，请把装有图片的消息放在状态根层：

```python
import base64
from pathlib import Path

image_data = base64.b64encode(Path("delivery.jpg").read_bytes()).decode()

response = classifier.invoke(
    {
        "state": [
            HumanMessage(
                content_blocks=[
                    {"type": "text", "text": "Photo of the delivered item."},
                    {"type": "image", "base64": image_data, "mime_type": "image/jpeg"},
                ]
            )
        ],
        "questions": {
            "damaged": Noul(instructions="Did the item arrive damaged?"),
        },
    }
)
```

> [!WARNING]
> JSON 状态不能携带媒体。对象或数组中的媒体块（包括内嵌消息中的媒体块）会被 `OpenAIClassifier` 丢弃，并发出 `UserWarning`。要保留消息中的图片，请把消息直接作为根状态传入。

## 配置 {#configuration}

| 参数 | 说明 |
|---|---|
| `model` | 决策模型名称，例如 `gpt-6-luna`。必填。 |
| `api_key` | OpenAI API 密钥，或返回密钥的同步或异步可调用对象。默认读取 `OPENAI_API_KEY`。走 LangSmith 网关时，依次读取 `LANGSMITH_GATEWAY_API_KEY`、`LANGSMITH_API_KEY`。 |
| `base_url` | API 请求的基地址。依次使用 `OPENAI_API_BASE`、在设置 `LANGSMITH_GATEWAY` 时使用 LangSmith 网关，再使用 `OPENAI_BASE_URL`。 |
| `organization` | OpenAI 组织 ID。依次默认读取 `OPENAI_ORG_ID`、`OPENAI_ORGANIZATION`。 |
| `timeout` | 请求超时，可传浮点数或 `httpx.Timeout`。 |
| `max_retries` | 最大重试次数；未设置时使用 OpenAI SDK 的默认值。 |
| `default_headers` | 每个请求都携带的请求头。 |
| `default_query` | 每个请求都携带的查询参数。 |
| `http_client` | 供 `invoke` 和 `batch` 使用的 `httpx.Client`。生命周期由调用方管理。 |
| `http_async_client` | 供 `ainvoke` 和 `abatch` 使用的 `httpx.AsyncClient`。生命周期由调用方管理。 |

异步可调用对象形式的 `api_key` 只能用于 `ainvoke` 和 `abatch`。

## 错误 {#errors}

- **`ValueError`**：没有可用 API 密钥时抛出。调用 `invoke` 时，若请求包含 API 不支持的内容，也会抛出此错误：`Box` 问题、少于两个标签的 `Choice`、标准中的媒体、文件或音频、非文本系统消息，或没有 ID 的工具调用。
- **`TypeError`**：当状态为 `None`、数字或布尔值时，由 `invoke` 抛出。
- **`ModelRefusalError`**：API 拒答任何问题时抛出，错误消息会列出被拒答的问题，其他问题的答案会被丢弃。可从 `langchain_core.exceptions` 导入。

## 智能体中间件 {#agent-middleware}

LangChain 提供两个 Beta 中间件，在智能体需要决策时使用决策模型。把 `OpenAIClassifier` 传给它们的 `classifier`。两者均需要 `langchain>=1.5.0`：

```bash uv
uv add "langchain>=1.5.0" "langchain-openai>=1.8.0"
```

```bash pip
pip install "langchain>=1.5.0" "langchain-openai>=1.8.0"
```

### 模型路由 {#route-models}

[`ModelRouterMiddleware`](/oss/langchain/middleware/built-in#model-router) 根据最新一条人类消息，从你指定的模型中选出这次运行使用的模型：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelChoice, ModelRouterMiddleware
from langchain_openai.decisions import OpenAIClassifier

router = ModelRouterMiddleware(
    choices={
        "fast": ModelChoice(
            model="openai:gpt-6-luna",
            criteria="Simple, well-scoped tasks.",
        ),
        "powerful": ModelChoice(
            model="openai:gpt-6-sol",
            criteria="Complex tasks that need deeper reasoning.",
        ),
    },
    instructions="Choose the least costly model that can complete the task.",
    classifier=OpenAIClassifier(model="gpt-6-luna"),
)

agent = create_agent("openai:gpt-6-luna", middleware=[router])

result = agent.invoke({"messages": [{"role": "user", "content": "What is 2 + 2?"}]})
print(result["model_route"].choice)
```

### 拦截工具调用 {#gate-tool-calls}

[`AutoModeMiddleware`](/oss/langchain/middleware/built-in#auto-mode) 检查你列出的工具调用，阻止分类器认定有风险的调用：

```python
from langchain.agents import create_agent
from langchain.agents.middleware import AutoModeMiddleware
from langchain.tools import tool
from langchain_openai.decisions import OpenAIClassifier


@tool
def delete_file(path: str) -> str:
    """Delete a file."""
    return f"Deleted {path}."


agent = create_agent(
    "openai:gpt-6-sol",
    tools=[delete_file],
    middleware=[
        AutoModeMiddleware(
            tools=[delete_file],
            classifier=OpenAIClassifier(model="gpt-6-luna"),
        )
    ],
)

result = agent.invoke({"messages": [{"role": "user", "content": "Delete notes.txt."}]})
print(result["messages"][-1].text)
```

默认指令将破坏性操作视为有风险，即使用户明确要求执行。如果智能体调用 `delete_file`，中间件会返回包含错误的 `ToolMessage`，而不执行工具。智能体会报告该调用已被拦截。

> [!WARNING]
> 别把秘密信息放进工具参数或对话状态，除非允许发送给 OpenAI。此中间件会拒绝有风险的调用，不会发起审批。如果需要由人审批，请搭配[人工介入中间件](/oss/langchain/middleware/built-in)。

## 追踪 {#tracing}

`OpenAIClassifier` 的运行会记录在 [LangSmith](/langsmith/observability)，提供商标为 `openai`，同时记录模型名称。可以把决策和 token 用量与应用的其他运行记录一起查看。

## 另请参阅 {#see-also}

- [OpenAI Decisions 指南](https://developers.openai.com/api/docs/guides/decisions)
- [OpenAI 提供商概览](/oss/integrations/providers/openai)
- [TypeSafe 集成](/oss/integrations/providers/typesafe)
- [预置中间件](/oss/langchain/middleware/built-in)
- [LangChain OpenAI API 参考](https://reference.langchain.com/python/langchain-openai)

> [!INFO]
> 有关原生 OpenAI Decisions API 的格式，包括逐题拒答和 OpenAI 专用中间件，请参阅 [OpenAI Decisions 集成](/oss/integrations/decision_models/openai)。
