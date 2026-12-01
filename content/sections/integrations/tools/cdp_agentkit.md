---
title: "Cdp agentkit toolkit integration"
titleZh: "Coinbase AgentKit 工具包集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/cdp_agentkit"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Coinbase Developer Platform 的 AgentKit 工具包。"
integration:
  name: Cdp agentkit toolkit
  pypi: coinbase-agentkit-langchain
---

# Coinbase AgentKit 工具包集成


Coinbase AgentKit 的 LangChain 扩展为大语言模型智能体提供与 [Coinbase Developer Platform](https://docs.cdp.coinbase.com/) 交互的工具。智能体可以执行转账、交易和与智能合约交互等链上操作。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类或辅助函数 | 软件包 | 可序列化 | JS 支持 | 版本 |
| :--- | :--- | :---: | :---: | :---: |
| `get_langchain_tools` | `coinbase-agentkit-langchain` | ❌ | ❌ | ![PyPI 版本](https://img.shields.io/pypi/v/coinbase-agentkit-langchain?style=flat-square&label=%20) |

## 配置 {#setup}

1. 安装 AgentKit 相关软件包。
2. 设置 CDP API 凭据。
3. 创建 `AgentKit` 实例，使用 `get_langchain_tools` 将其转换为 LangChain 工具。
4. 将工具传给智能体。

若要自动追踪各个工具，请设置 [LangSmith](/langsmith/observability) API 密钥：

```python
import getpass
import os

os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

```bash
pip install -qU coinbase-agentkit coinbase-agentkit-langchain
```

#### 设置环境变量 {#set-environment-variables}

在 [CDP 门户](https://portal.cdp.coinbase.com/access/api)创建 API 凭据，然后设置：

```python
import getpass
import os

for env_var in [
    "CDP_API_KEY_ID",
    "CDP_API_KEY_PRIVATE",
]:
    if not os.getenv(env_var):
        os.environ[env_var] = getpass.getpass(f"Enter your {env_var}: ")

```

## 实例化 {#instantiation}

```python
from coinbase_agentkit import AgentKit
from coinbase_agentkit_langchain import get_langchain_tools

agent_kit = AgentKit()
tools = get_langchain_tools(agent_kit)
```

有关钱包提供方、操作提供方和高级配置，请参阅 [Coinbase AgentKit README](https://github.com/coinbase/agentkit/blob/master/python/coinbase-agentkit/README.md)。

## 工具 {#tools}

```python
for tool in tools:
    print(tool.name)
```

可用操作取决于为 `AgentKit` 配置的操作提供方。常见功能包括查看钱包详情和余额、从水龙头领取资金、转账、交易，以及部署代币或 NFT。

## 在智能体中使用 {#use-within-an-agent}

```python
from langchain.agents import create_agent
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o-mini")

agent = create_agent(model=llm, tools=tools)
```

完整的可运行示例使用了 CDP 智能钱包，请参阅 [AgentKit LangChain 聊天机器人示例](https://github.com/coinbase/agentkit/blob/main/python/examples/langchain-cdp-smart-wallet-chatbot/chatbot.py)。

## API 参考 {#api-reference}

有关配置选项和 API 的详细说明，请参阅：

- [API 参考](https://docs.cdp.coinbase.com/)
- [AgentKit LangChain 扩展](https://github.com/coinbase/agentkit/tree/main/python/framework-extensions/langchain)
- [源代码](https://github.com/coinbase/agentkit)
