---
title: "Composio integration"
titleZh: "Composio 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/composio"
status: "translated"
descriptionZh: "通过 Composio 的统一 API 平台，让智能体安全访问 1,000 多个工具包和 20,000 多个工具，并利用 OAuth 处理、事件驱动工作流和多用户支持。"
integration:
  name: Composio
  pypi: composio-langchain
---

# Composio 工具集成


[Composio](https://composio.dev) 是一个集成平台，为智能体提供对 1,000 多个工具包和 20,000 多个工具的安全访问，覆盖 GitHub、Slack、Notion 等常用应用。智能体可以通过 MCP 或直接调用 API 与外部服务交互，身份验证、权限和事件驱动工作流由 Composio 处理。

`composio-langchain` 软件包将 Composio 工具封装成 LangChain 工具，并兼容 LangChain 当前的 `create_agent` API。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 版本 |
| :--- | :--- | :---: | :---: | :---: |
| `Composio` | [`composio-langchain`](https://pypi.org/project/composio-langchain/) | 否 | 是 | ![PyPI 版本](https://img.shields.io/pypi/v/composio-langchain?style=flat-square&label=%20) |

有关 JavaScript 和 TypeScript 的用法，请参阅 [Composio JS 集成文档](/oss/javascript/integrations/tools/composio)。

### 工具功能 {#tool-features}

- **1,000 多个工具包和 20,000 多个工具**：为 GitHub、Slack、Gmail、Jira、Notion 等服务提供预置集成，可以通过 MCP 或直接调用 API 使用。
- **身份验证管理**：处理 OAuth 流程、API 密钥和身份验证状态。
- **事件驱动工作流**：可根据 Slack 新消息、GitHub 提交等外部事件触发智能体。
- **细粒度权限**：按用户控制工具访问与数据公开范围。
- **企业级管控**：支持治理、审计、单点登录和组织范围的管控，并提供 SOC 2 和 ISO 27001:2022 认证，便于企业安全审查。
- **支持自定义工具**：可添加专有 API 和内部工具。

## 配置 {#setup}

该集成包含在 `composio-langchain` 软件包中。

```bash pip
pip install -U composio-langchain langchain langchain-openai
```

```bash uv
uv add composio-langchain langchain langchain-openai
```


### 凭据 {#credentials}

需要提供 Composio API 密钥。在 [composio.dev](https://composio.dev) 注册即可获取。

```python
import getpass
import os

if not os.environ.get("COMPOSIO_API_KEY"):
    os.environ["COMPOSIO_API_KEY"] = getpass.getpass("Composio API key:\n")
```

也可以配置 [LangSmith](/langsmith/home) 来追踪运行过程：

```python
# os.environ["LANGSMITH_API_KEY"] = getpass.getpass("LangSmith API key:\n")
# os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

用 LangChain 提供方初始化 Composio。创建会话，指定智能体要访问的用户和工具包集合：

```python
from composio import Composio
from composio_langchain import LangchainProvider

composio = Composio(provider=LangchainProvider())
session = composio.create(user_id="user_123", toolkits=["GITHUB"])
tools = session.tools()
```

`session.tools()` 返回 Composio 路由工具，例如 `COMPOSIO_SEARCH_TOOLS`、`COMPOSIO_GET_TOOL_SCHEMAS` 和 `COMPOSIO_MANAGE_CONNECTIONS`。智能体用这些工具查找工具包中的具体工具、查看架构、管理身份验证和执行操作。

### 可用工具包 {#available-toolkits}

Composio 为许多服务提供工具包：

| 类别 | 工具包示例 |
| :----------------- | :------------------------------------------------------------ |
| 办公效率 | GitHub、Slack、Gmail、Jira、Notion、Asana、Trello、ClickUp |
| 沟通协作 | Discord、Telegram、WhatsApp、Microsoft Teams |
| 开发 | GitLab、Bitbucket、Linear、Sentry |
| 数据与分析 | Google Sheets、Airtable、HubSpot、Salesforce |

完整列表请参阅 [Composio 工具包目录](https://docs.composio.dev/toolkits/introduction)。

## 调用 {#invocation}

### 查找工具 {#discover-tools}

让智能体执行操作前，可用 `session.search(...)` 查看匹配的具体工具和连接状态：

```python
search = session.search(query="get authenticated github user")

for result in search.results:
    print(result.primary_tool_slugs)

for status in search.toolkit_connection_statuses:
    print(status.toolkit, status.has_active_connection, status.status_message)
```

如果工具包尚未连接，Composio 会引导智能体使用 `COMPOSIO_MANAGE_CONNECTIONS`，也可以按照[配置身份验证](#authentication-setup)中的说明自行创建授权链接。

### 底层工具加载 {#low-level-tool-loading}

大多数智能体工作流应优先使用 `composio.create(...)` 和 `session.tools()`。如果想自行直接加载工具列表，也可以使用较底层的 `composio.tools.get(...)` API：

```python
github_tools = composio.tools.get(
    user_id="user_123",
    toolkits=["GITHUB"],
    limit=10,
)

read_scoped_tools = composio.tools.get(
    user_id="user_123",
    toolkits=["GITHUB"],
    scopes=["read"],
    limit=10,
)

specific_tool = composio.tools.get(
    user_id="user_123",
    tools=["GITHUB_GET_THE_AUTHENTICATED_USER"],
)
```

## 在智能体中使用 {#use-within-an-agent}

下面是将 Composio 工具用于 LangChain 智能体的完整只读示例。它让模型查看可用的 GitHub 个人资料读取工具，无需更改外部状态。

```python
import getpass
import os

if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("OpenAI API key:\n")
```

```python
from composio import Composio
from composio_langchain import LangchainProvider
from langchain.agents import create_agent
from langchain_openai import ChatOpenAI

composio = Composio(provider=LangchainProvider())
session = composio.create(user_id="user_123", toolkits=["GITHUB"])
tools = session.tools()

model = ChatOpenAI(model="gpt-5.4-mini")
agent = create_agent(model=model, tools=tools)

result = agent.invoke(
    {
        "messages": [
            (
                "user",
                "List available Composio tool names for reading GitHub user "
                "profile data. Do not execute external account actions, do not "
                "ask me to authenticate, and do not mutate anything.",
            )
        ]
    }
)

print(result["messages"][-1].content)
```

## 配置身份验证 {#authentication-setup}

若工具需要访问用户的外部账户，该用户必须连接相应的工具包。

若采用手动身份验证，从会话创建连接请求：

```python
connection_request = session.authorize("github")
print(connection_request.redirect_url)
```

用户完成授权流程后，相同的 `user_id` 即可使用已连接的账户。

若要在对话中完成身份验证，可以允许智能体在工具包没有活跃连接时调用 `COMPOSIO_MANAGE_CONNECTIONS`。这样它就能在执行工具包中的操作前，引导用户连接所需账户。

## 多用户场景 {#multi-user-scenarios}

为应用中每个用户使用稳定的 `user_id`。用户各自连接账户，Composio 会用与相应 `user_id` 关联的凭据执行工具包中的操作。

```python
session_alice = composio.create(user_id="alice", toolkits=["GITHUB"])
session_bob = composio.create(user_id="bob", toolkits=["GITHUB"])

alice_agent = create_agent(model=model, tools=session_alice.tools())
bob_agent = create_agent(model=model, tools=session_bob.tools())
```

## 事件驱动工作流 {#event-driven-workflows}

Composio 支持由外部事件触发智能体。已连接应用发生 GitHub 提交、收到 Slack 消息等事件时，触发器可向应用发送结构化载荷。

### 查看触发器配置 {#inspect-trigger-configuration}

创建触发器前，先检查所需的配置：

```python
from composio import Composio

composio = Composio()

trigger_type = composio.triggers.get_type("GITHUB_COMMIT_EVENT")
print(trigger_type.config)
```

### 创建触发器 {#create-a-trigger}

连接相关账户并备齐所需配置后，就可以创建触发器：

```python
trigger = composio.triggers.create(
    slug="GITHUB_COMMIT_EVENT",
    user_id="user_123",
    trigger_config={
        "owner": "composiohq",
        "repo": "composio",
    },
)

print(trigger.trigger_id)
```

### Webhook {#webhooks}

在生产环境中，请在 [Composio 控制台](https://platform.composio.dev/settings/events)配置 Webhook：

```python
from fastapi import FastAPI, Request

app = FastAPI()


@app.post("/webhook")
async def webhook_handler(request: Request):
    payload = await request.json()

    if payload.get("triggerSlug") == "GITHUB_COMMIT_EVENT":
        commit_data = payload.get("payload")
        # Invoke your agent with commit_data here.

    return {"status": "success"}
```

详情参见 [Composio 触发器文档](https://docs.composio.dev/docs/using-triggers)。

## 自定义工具 {#custom-tools}

Composio 允许创建自定义工具，并与内置工具一起使用。

```python
from pydantic import BaseModel, Field


class AddTwoNumbersInput(BaseModel):
    a: int = Field(description="The first number to add")
    b: int = Field(description="The second number to add")


@composio.tools.custom_tool
def add_two_numbers(request: AddTwoNumbersInput) -> int:
    """Add two numbers."""
    return request.a + request.b


tools = session.tools()
tools.append(add_two_numbers)
```

## API 参考 {#api-reference}

有关 Composio 功能与配置选项的详细说明，请参阅：

- [Composio 文档](https://docs.composio.dev)
- [Composio 的 LangChain 提供方指南](https://docs.composio.dev/docs/providers/langchain)
- [可用工具和操作](https://docs.composio.dev/toolkits/introduction)
