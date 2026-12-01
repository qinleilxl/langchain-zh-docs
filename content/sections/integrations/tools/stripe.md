---
title: "StripeAgentToolkit integration"
titleZh: "StripeAgentToolkit 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/stripe"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 StripeAgentToolkit 工具。"
integration:
  name: StripeAgentToolkit
  pypi: stripe-agent-toolkit
---

# StripeAgentToolkit 集成


> [!WARNING]
>
> `stripe-agent-toolkit` 已弃用。Stripe 建议改用托管的 [Stripe MCP 服务器](https://docs.stripe.com/mcp)。详情参见 Stripe 的[弃用公告](https://github.com/stripe/ai)。


本指南简要介绍如何开始使用 Stripe 的智能体工具包。

如需进一步了解 `StripeAgentToolkit`，请参阅 [Stripe 的发布博客](https://stripe.dev/blog/adding-payments-to-your-agentic-workflows)或该项目的 [PyPI 页面](https://pypi.org/project/stripe-agent-toolkit/)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | [JS 支持](https://github.com/stripe/agent-toolkit?tab=readme-ov-file#typescript) | 版本 |
| :--- | :--- | :---: | :---: | :---: |
| `StripeAgentToolkit` | [`stripe-agent-toolkit`](https://pypi.org/project/stripe-agent-toolkit) | ❌ | ✅ |  ![PyPI 版本](https://img.shields.io/pypi/v/stripe-agent-toolkit?style=flat-square&label=%20) |

## 配置 {#setup}

此软件包由 Stripe 团队在 `stripe-agent-toolkit` 项目中维护。

可以使用 `pip` 安装该软件包，并同时安装后续示例所需的 LangGraph：

```python
pip install --quiet -U langgraph stripe-agent-toolkit
```

> [!NOTE]
>
> 如果仍需使用这个软件包，请固定依赖版本 `mcp<2`。`stripe-agent-toolkit` 0.7.1 允许任意 `mcp>=1.0` 版本，但 mcp 2.x 移除了 `streamablehttp_client`，全新安装时会触发 `ImportError`。


### 凭据 {#credentials}

除了安装软件包，还需要用 Stripe 账户的私密密钥配置该集成。可在 [Stripe 控制台](https://dashboard.stripe.com/account/apikeys)获取这个密钥。

```python
import getpass
import os

if not os.environ.get("STRIPE_SECRET_KEY"):
    os.environ["STRIPE_SECRET_KEY"] = getpass.getpass("STRIPE API key:\n")
```

还可以选择配置 [LangSmith](https://smith.langchain.com)，以获得更好的可观测性：

```python
os.environ["LANGSMITH_TRACING"] = "true"
# os.environ["LANGSMITH_API_KEY"] = getpass.getpass()
```

## 实例化 {#instantiation}

下面演示如何创建 Stripe 工具包实例。

```python
from stripe_agent_toolkit.langchain.toolkit import StripeAgentToolkit

stripe_agent_toolkit = StripeAgentToolkit(
    secret_key=os.getenv("STRIPE_SECRET_KEY"),
    configuration={
        "actions": {
            "payment_links": {
                "create": True,
            },
        }
    },
)
```

## 智能体 {#agent}

下面演示如何用这个工具包在 LangGraph 中创建基本智能体：

```python
from langchain_anthropic import ChatAnthropic
from langchain.agents import create_agent


model = ChatAnthropic(
    model="claude-sonnet-4-6",
)

langgraph_agent_executor = create_agent(model, stripe_agent_toolkit.get_tools())

input_state = {
    "messages": """
        Create a payment link for a new product called 'test' with a price
        of $100. Come up with a funny description about buy bots,
        maybe a haiku.
    """,
}

output_state = langgraph_agent_executor.invoke(input_state)

print(output_state["messages"][-1].content)
```
