---
title: "Discord integration"
titleZh: "Discord 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/discord"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Discord 工具。"
integration:
  name: Discord
  pypi: langchain-discord
---

# Discord 工具集成



本指南简要介绍如何使用 [`langchain_discord`](/oss/integrations/tools/) 中的 Discord 工具。有关各工具和配置的详细信息，请查阅仓库中的文档字符串或对应的文档页面。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 版本 |
| :---                                 |:------------------------------------------------------------------------| :---:        | :---:                                                                           |:-------------------------------------------------------------------------------------------------------:|
| `DiscordReadMessages`、`DiscordSendMessage` | [`langchain-discord-shikenso`](https://github.com/Shikenso-Analytics/langchain-discord) | 不适用 | 待定 | ![PyPI 版本](https://img.shields.io/pypi/v/langchain-discord-shikenso?style=flat-square&label=%20) |

### 工具功能 {#tool-features}

- **`DiscordReadMessages`**：读取指定频道的消息。
- **`DiscordSendMessage`**：向指定频道发送消息。

## 配置 {#setup}

此集成由 `langchain-discord-shikenso` 提供。安装方法如下：

```python
pip install --quiet -U langchain-discord-shikenso
```

### 凭据 {#credentials}

此集成要求将 `DISCORD_BOT_TOKEN` 设为环境变量，以便向 Discord API 进行身份验证。

```bash
export DISCORD_BOT_TOKEN="your-bot-token"
```

```python
import getpass
import os

# Example prompt to set your token if not already set:
# if not os.environ.get("DISCORD_BOT_TOKEN"):
#     os.environ["DISCORD_BOT_TOKEN"] = getpass.getpass("DISCORD Bot Token:\n")
```

还可以选择配置 [LangSmith](https://smith.langchain.com)，用于追踪或观测：

```python
os.environ["LANGSMITH_TRACING"] = "true"
# os.environ["LANGSMITH_API_KEY"] = getpass.getpass()
```

## 实例化 {#instantiation}

以下示例演示如何实例化 `langchain_discord` 中的 Discord 工具。请根据实际需要调整。

```python
from langchain_discord.tools.discord_read_messages import DiscordReadMessages
from langchain_discord.tools.discord_send_messages import DiscordSendMessage

read_tool = DiscordReadMessages()
send_tool = DiscordSendMessage()

# Example usage:
# response = read_tool({"channel_id": "1234567890", "limit": 5})
# print(response)
#
# send_result = send_tool({"message": "Hello from notebook!", "channel_id": "1234567890"})
# print(send_result)
```

## 调用 {#invocation}

### 传入参数直接调用 {#direct-invocation-with-args}

下面是一个用字典传入关键字参数来调用工具的简单示例。

```python
invocation_args = {"channel_id": "1234567890", "limit": 3}
response = read_tool(invocation_args)
response
```

### 使用 ToolCall 调用 {#invocation-with-toolcall}

如果已获得模型生成的 `ToolCall`，可按照下面的格式将其传给 `tool.invoke()`。

```python
tool_call = {
    "args": {"channel_id": "1234567890", "limit": 2},
    "id": "1",
    "name": read_tool.name,
    "type": "tool_call",
}

tool.invoke(tool_call)
```

## 串联使用 {#chaining}

以下完整示例说明如何在由大语言模型驱动的链或智能体中集成 `DiscordReadMessages` 和 `DiscordSendMessage` 工具。示例假设你有一个函数（如 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)），用它创建能够在适当时机调用工具的 LangChain 智能体。

```python
# Example: Using Discord Tools in an Agent

from langchain.agents import create_agent
from langchain_discord.tools.discord_read_messages import DiscordReadMessages
from langchain_discord.tools.discord_send_messages import DiscordSendMessage


# 1. Instantiate or configure your language model
# (Replace with your actual LLM, e.g., ChatOpenAI(temperature=0))
model = ...

# 2. Create instances of the Discord tools
read_tool = DiscordReadMessages()
send_tool = DiscordSendMessage()

# 3. Build an agent that has access to these tools
agent_executor = create_agent(model, [read_tool, send_tool])

# 4. Formulate a user query that may invoke one or both tools
example_query = "Please read the last 5 messages in channel 1234567890"

# 5. Execute the agent in streaming mode (or however your code is structured)
stream = agent_executor.stream_events(
    {"messages": [("user", example_query)]},
    version="v3",
)

# 6. Print out the model's responses (and any tool outputs) as they arrive
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

---

## API 参考 {#api-reference}

请查阅以下文件中的文档字符串：

- [discord_read_messages.py](https://github.com/Shikenso-Analytics/langchain-discord/blob/main/langchain_discord/tools/discord_read_messages.py)
- [discord_send_messages.py](https://github.com/Shikenso-Analytics/langchain-discord/blob/main/langchain_discord/tools/discord_send_messages.py)
- [toolkits.py](https://github.com/Shikenso-Analytics/langchain-discord/blob/main/langchain_discord/toolkits.py)

其中介绍了使用方法、参数和高级配置。
