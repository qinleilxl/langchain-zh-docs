---
title: "OpenAI middleware integration"
titleZh: "OpenAI 中间件集成"
source: "https://docs.langchain.com/oss/python/integrations/middleware/openai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OpenAI 中间件。"
integration:
  name: OpenAI middleware
  pypi: langchain-openai
  featured: true
  available: Content moderation, model routing, and tool-risk gating
  source: "[`langchain-ai/langchain`](https://github.com/langchain-ai/langchain/tree/master/libs/partners/openai)"
---

# OpenAI 中间件集成

专为 OpenAI 模型设计的中间件。有关背景，请参阅[中间件](/oss/langchain/middleware/overview)。

| 中间件 | 说明 |
|------------|-------------|
| [内容审核](#content-moderation) | 使用 OpenAI 的审核端点审核智能体交互内容 |
| [模型路由](/oss/integrations/decision_models/openai#model-routing) | 使用 OpenAI Decisions API（测试版）为每次智能体运行选择模型 |
| [工具风险拦截](/oss/integrations/decision_models/openai#tool-risk-gating) | 使用 OpenAI Decisions API（测试版）阻止有风险的工具调用 |

## 内容审核 {#content-moderation}

使用 OpenAI 的审核端点审核智能体交互内容，包括用户输入、模型输出和工具结果，以检测并处理不安全内容。适用场景包括：

- 有内容安全和合规要求的应用
- 过滤有害、仇恨或不适当内容
- 为面向客户的智能体提供安全防护
- 满足平台的审核要求

> [!INFO]
>
> 了解 [OpenAI 审核模型](https://platform.openai.com/docs/guides/moderation)及其审核类别。


**API 参考：** [`OpenAIModerationMiddleware`](https://reference.langchain.com/python/langchain-openai/middleware/openai_moderation/OpenAIModerationMiddleware)

```python
from langchain_openai import ChatOpenAI
from langchain_openai.middleware import OpenAIModerationMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatOpenAI(model="gpt-6.1-sol"),
    tools=[search_tool, database_tool],
    middleware=[
        OpenAIModerationMiddleware(
            model="omni-moderation-latest",
            check_input=True,
            check_output=True,
            exit_behavior="end",
        ),
    ],
)
```


<details>
<summary>配置选项</summary>


**`model`**（类型：`ModerationModel`；默认值：`omni-moderation-latest`）

使用的 OpenAI 审核模型。可选值：`'omni-moderation-latest'`、`'omni-moderation-2024-09-26'`、`'text-moderation-latest'`、`'text-moderation-stable'`。


**`check_input`**（类型：`bool`；默认值：`True`）

是否在调用模型前检查用户输入消息。


**`check_output`**（类型：`bool`；默认值：`True`）

是否在调用模型后检查模型输出消息。


**`check_tool_results`**（类型：`bool`；默认值：`False`）

是否在调用模型前检查工具结果消息。


**`exit_behavior`**（类型：`string`；默认值：`end`）

检出违规内容时的处理方式。可选值：

- `'end'`：立即结束智能体运行并返回违规提示。
- `'error'`：抛出 `OpenAIModerationError` 异常。
- `'replace'`：用违规提示替换被标记的内容，然后继续运行。


**`violation_message`**（类型：`str | None`）

自定义违规提示模板。支持以下模板变量：

- `{categories}`：以逗号分隔的标记类别。
- `{category_scores}`：包含各类别分数的 JSON 字符串。
- `{original_content}`：被标记的原始内容。

默认值：`"I'm sorry, but I can't comply with that request. It was flagged for {categories}."`（抱歉，我无法满足该请求。内容被标记为 {categories}。）


**`client`**（类型：`OpenAI | None`）

可选，复用预先配置的 OpenAI 客户端。不提供则创建新客户端。


**`async_client`**（类型：`AsyncOpenAI | None`）

可选，复用预先配置的异步 OpenAI 客户端。不提供则创建新客户端。



</details>



<details>
<summary>完整示例</summary>


此中间件集成 OpenAI 审核端点，在不同阶段检查内容：

**审核阶段：**
- `check_input`：在调用模型前检查用户消息。
- `check_output`：在调用模型后检查 AI 消息。
- `check_tool_results`：在调用模型前检查工具输出。

**违规处理：**
- `'end'`（默认）：停止运行并返回违规提示。
- `'error'`：抛出异常，由应用处理。
- `'replace'`：替换被标记的内容并继续运行。

```python
from langchain_openai import ChatOpenAI
from langchain_openai.middleware import OpenAIModerationMiddleware
from langchain.agents import create_agent


# Basic moderation
agent = create_agent(
    model=ChatOpenAI(model="gpt-6.1-sol"),
    tools=[search_tool, customer_data_tool],
    middleware=[
        OpenAIModerationMiddleware(
            model="omni-moderation-latest",
            check_input=True,
            check_output=True,
        ),
    ],
)

# Strict moderation with custom message
agent_strict = create_agent(
    model=ChatOpenAI(model="gpt-6.1-sol"),
    tools=[search_tool, customer_data_tool],
    middleware=[
        OpenAIModerationMiddleware(
            model="omni-moderation-latest",
            check_input=True,
            check_output=True,
            check_tool_results=True,
            exit_behavior="error",
            violation_message=(
                "Content policy violation detected: {categories}. "
                "Please rephrase your request."
            ),
        ),
    ],
)

# Moderation with replacement behavior
agent_replace = create_agent(
    model=ChatOpenAI(model="gpt-6.1-sol"),
    tools=[search_tool],
    middleware=[
        OpenAIModerationMiddleware(
            check_input=True,
            exit_behavior="replace",
            violation_message="[Content removed due to safety policies]",
        ),
    ],
)
```

</details>
