---
title: "Log, trace, and monitor Portkey integrations"
titleZh: "使用 Portkey 记录日志、追踪和监控"
source: "https://docs.langchain.com/oss/python/integrations/providers/portkey/logging_tracing_portkey"
status: "translated"
descriptionZh: "在 LangChain Python 中使用 Portkey 记录日志、追踪和监控。"
---

# 使用 Portkey 记录日志、追踪和监控

使用 LangChain 构建应用或智能体时，一项用户请求往往会触发多次 API 调用。这些调用在分析时并不会自动关联。[**Portkey**](/oss/integrations/providers/portkey/) 将来自同一用户请求的嵌入、补全及其他调用记录在同一个追踪 ID 下，让你完整了解用户交互过程。

本笔记本逐步演示如何在 LangChain 应用中使用 `Portkey` 记录日志、追踪和监控大语言模型调用。

先导入 Portkey、OpenAI 和智能体工具：

```python
import os

from langchain_classic.agents import AgentExecutor, create_openai_tools_agent
from langchain_openai import ChatOpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders
```

在下方粘贴你的 OpenAI API 密钥。[可在此获取](https://platform.openai.com/account/api-keys)。

```python
os.environ["OPENAI_API_KEY"] = "..."
```

## 获取 Portkey API 密钥 {#get-portkey-api-key}

1. [注册 Portkey](https://app.portkey.ai/signup)。
2. 在[仪表板](https://app.portkey.ai/)中点击左下角的个人资料图标，然后点击 “Copy API Key”（复制 API 密钥）。
3. 将密钥粘贴在下方。

```python
PORTKEY_API_KEY = "..."  # Paste your Portkey API Key here
```

## 设置追踪 ID {#set-trace-id}

1. 在下方设置请求的追踪 ID。
2. 可以让同一用户请求触发的所有 API 调用共用一个追踪 ID。

```python
TRACE_ID = "uuid-trace-id"  # Set trace id here
```

## 生成 Portkey 请求头 {#generate-portkey-headers}

```python
portkey_headers = createHeaders(
    api_key=PORTKEY_API_KEY, provider="openai", trace_id=TRACE_ID
)
```

定义要使用的提示和工具：

```python
from langchain_classic import hub
from langchain.tools import tool

prompt = hub.pull("hwchase17/openai-tools-agent")


@tool
def multiply(first_int: int, second_int: int) -> int:
    """Multiply two integers together."""
    return first_int * second_int


@tool
def exponentiate(base: int, exponent: int) -> int:
    "Exponentiate the base to the exponent power."
    return base**exponent


tools = [multiply, exponentiate]
```

按平时的方式运行智能体。**唯一**的改动是在请求中**加入前面生成的请求头**。

```python
model = ChatOpenAI(
    base_url=PORTKEY_GATEWAY_URL, default_headers=portkey_headers, temperature=0
)

# Construct the OpenAI Tools agent
agent = create_openai_tools_agent(model, tools, prompt)

# Create an agent executor by passing in the agent and tools
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

agent_executor.invoke(
    {
        "input": "Take 3 to the fifth power and multiply that by thirty six, then square the result"
    }
)
```

```text
> Entering new AgentExecutor chain...

Invoking: `exponentiate` with `{'base': 3, 'exponent': 5}`


243
Invoking: `multiply` with `{'first_int': 243, 'second_int': 36}`


8748
Invoking: `exponentiate` with `{'base': 8748, 'exponent': 2}`


76527504The result of taking 3 to the fifth power, multiplying it by 36, and then squaring the result is 76,527,504.

> Finished chain.
```

```text
{'input': 'Take 3 to the fifth power and multiply that by thirty six, then square the result',
 'output': 'The result of taking 3 to the fifth power, multiplying it by 36, and then squaring the result is 76,527,504.'}
```

## Portkey 日志和追踪的工作原理 {#how-logging--tracing-works-on-portkey}

**记录日志**

- 默认情况下，所有通过 Portkey 发送的请求都会记录日志。
- 每条请求日志包括 `timestamp`（时间戳）、`model name`（模型名）、`total cost`（总费用）、`request time`（请求耗时）、`request json`（请求 JSON）、`response json`（响应 JSON）及 Portkey 的其他功能信息。

**[追踪](https://portkey.ai/docs/product/observability-modern-monitoring-for-llms/traces)**

- 追踪 ID 随每个请求传递，可在 Portkey 仪表板的日志中看到。
- 也可以按需为每个请求设置**不同的追踪 ID**。
- 还可以为某个追踪 ID 附加用户反馈。[了解详情](https://portkey.ai/docs/product/observability-modern-monitoring-for-llms/feedback)。

对于上面的请求，可按下图查看完整的日志追踪：
![在 Portkey 上查看 LangChain 追踪记录](https://assets.portkey.ai/docs/agent_tracing.gif)

## 高级 LLMOps 功能：缓存、标签和重试 {#advanced-llmops-features---caching-tagging-retries}

除记录日志和追踪之外，Portkey 还提供其他功能，为现有工作流补充生产环境所需的能力：

**缓存**

通过缓存回答已处理过的客户查询，无需再次发送到 OpenAI。可以匹配完全相同的字符串，也可以匹配语义相似的字符串。缓存可以节省开支，并将延迟降至原来的二十分之一。[文档](https://portkey.ai/docs/product/ai-gateway-streamline-llm-integrations/cache-simple-and-semantic)

**重试**

对失败的 API 请求自动重试**最多 5 次**。采用**指数退避**策略，逐步拉长重试间隔，防止网络过载。[文档](https://portkey.ai/docs/product/ai-gateway-streamline-llm-integrations)

**标签**

使用预先定义的标签详细追踪和审计每次用户交互。[文档](https://portkey.ai/docs/product/observability-modern-monitoring-for-llms/metadata)
