---
title: "Discord integrations"
titleZh: "Discord 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/discord-shikenso"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Discord。"
---

# Discord 集成

> [Discord](https://discord.com/) 是一个即时消息、语音和视频通信平台，被各种社区广泛使用。

## 安装与配置 {#installation-and-setup}

安装 `langchain-discord-shikenso` 软件包：

```bash pip
pip install langchain-discord-shikenso
```

```bash uv
uv add langchain-discord-shikenso
```

必须通过环境变量提供机器人令牌，工具才能向 Discord API 验证身份：

```bash
export DISCORD_BOT_TOKEN="your-discord-bot-token"
```

如果未设置 `DISCORD_BOT_TOKEN`，在实例化工具时就会抛出 `ValueError`。

---

## 工具 {#tools}

以下代码片段演示如何在 Discord 中读取和发送消息。有关详情，请参阅 [Discord 工具文档](/oss/integrations/tools/discord)。

```python
from langchain_discord.tools.discord_read_messages import DiscordReadMessages
from langchain_discord.tools.discord_send_messages import DiscordSendMessage

# Create tool instances
read_tool = DiscordReadMessages()
send_tool = DiscordSendMessage()

# Example: Read the last 3 messages from channel 1234567890
read_result = read_tool({"channel_id": "1234567890", "limit": 3})
print(read_result)

# Example: Send a message to channel 1234567890
send_result = send_tool({"channel_id": "1234567890", "message": "Hello from Markdown example!"})
print(send_result)
```

---

## 工具包 {#toolkit}

`DiscordToolkit` 将多个 Discord 工具整合到同一接口。有关示例，请参阅 [Discord 工具包文档](/oss/integrations/tools/discord)。

```python
from langchain_discord.toolkits import DiscordToolkit

toolkit = DiscordToolkit()
tools = toolkit.get_tools()

read_tool = tools[0]  # DiscordReadMessages
send_tool = tools[1]  # DiscordSendMessage
```

---

## 后续集成 {#future-integrations}

未来可能会添加更多 Discord 集成，例如文档加载器和对话加载器。
详情见 [Discord 开发者文档](https://discord.com/developers/docs/intro)。也可以关注 [langchain_discord 的 GitHub 仓库](https://github.com/Shikenso-Analytics/langchain-discord)，获取更新和进阶示例。
