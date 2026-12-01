---
title: "Privy integration"
titleZh: "Privy 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/privy"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Privy 工具。"
integration:
  name: Privy
  pypi: langchain-privy
---

# Privy 工具集成


[Privy](https://privy.io) 为 AI 智能体提供可大规模使用的钱包基础设施。

## 概览 {#overview}

用它可以创建具备以下能力的智能体：

- 自动创建和管理钱包
- 使用稳定币等多种数字资产付款
- 签署消息和交易
- 查询钱包余额和地址

### 工作原理 {#how-it-works}

Privy 提供钱包基础设施，简化与区块链的交互：

1. 给智能体配备功能齐全的钱包。
2. 通过交易策略保护智能体的资产。
3. 快速付款。

**轻松上手**
Privy 与传统钱包方案不同，可以为智能体自动创建嵌入式钱包，无需管理私钥或助记词，也无需复杂的配置。

**面向生产环境的基础设施**
多款主流 Web3 应用采用 Privy，它能够大规模处理安全密钥生成、多链地址派生、交易签名和合规策略。

### 快速入门 {#quickstart}

```python
import os
from langchain_privy import PrivyWalletTool
from langchain.agents import create_agent

# Set credentials
os.environ["PRIVY_APP_ID"] = "your-privy-app-id"
os.environ["PRIVY_APP_SECRET"] = "your-privy-app-secret"

# Initialize wallet tool (automatically creates wallet)
privy_tool = PrivyWalletTool()
print(f"Wallet created! Address: {privy_tool.wallet_address}")

# Create agent
agent = create_agent(
    model="claude-sonnet-4-6",
    tools=[privy_tool],
)

# Agent can now perform wallet operations
agent.invoke({"messages": [{"role": "user", "content": "What's my wallet address on Base?"}]})
```

完整实现请参阅[示例](https://github.com/privy-io/langchain-privy/tree/main/examples)。

## 配置 {#setup}

在 [Privy 控制台](https://dashboard.privy.io)注册并创建应用。你会获得：

-   **App ID**：应用标识符。
-   **App Secret**：用于服务端身份验证的密钥。

1. 安装软件包：

```bash
pip install langchain-privy
```

2. 设置凭据：

```python
import os
import getpass

os.environ["PRIVY_APP_ID"] = getpass.getpass("Enter your Privy App ID: ")
os.environ["PRIVY_APP_SECRET"] = getpass.getpass("Enter your Privy App Secret: ")
```

## 实例化 {#instantiation}

```python
from langchain_privy import PrivyWalletTool

# Automatically creates a new Ethereum wallet
tool = PrivyWalletTool()

# Or create on a specific chain
base_tool = PrivyWalletTool(chain_type="base")
solana_tool = PrivyWalletTool(chain_type="solana")

# Or reuse an existing wallet
existing_tool = PrivyWalletTool(wallet_id="wal_abc123...")
```

## 调用 {#invocation}

### 可用操作 {#available-operations}

```python
# Get wallet address for any chain
tool.invoke({
    "operation": "get_wallet_address",
    "chain": "base"
})

# Sign a message
tool.invoke({
    "operation": "sign_message",
    "message": "Hello from LangChain!",
    "chain": "ethereum"
})

# Check balance
tool.invoke({
    "operation": "get_balance",
    "chain": "base"
})

# Send transaction
tool.invoke({
    "operation": "send_transaction",
    "chain": "base",
    "to": "0x1234567890123456789012345678901234567890",
    "value": "0.001",
    "unit": "ether"
})
```

## 在智能体中使用 {#use-within-an-agent}

```python
import os
from langchain_privy import PrivyWalletTool
from langchain.agents import create_agent

# Set credentials
os.environ["PRIVY_APP_ID"] = "your-privy-app-id"
os.environ["PRIVY_APP_SECRET"] = "your-privy-app-secret"

# Initialize tools
tools = [PrivyWalletTool()]

# Create agent
agent = create_agent(
    model="claude-sonnet-4-6",
    tools=tools,
)

# Natural language wallet operations
agent.invoke({
    "messages": [{"role": "user", "content": "Sign the message 'Verified by AI Agent' and then check my balance on Base"}]
})
```

---

## API 参考 {#api-reference}

-   完整文档请参阅 [langchain-privy GitHub 仓库](https://github.com/privy-io/langchain-privy)。
-   有关 Privy 的更多信息，请参阅 [Privy 文档](https://docs.privy.io)。
