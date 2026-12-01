---
title: "Mcp toolbox for databases integration"
titleZh: "MCP Toolbox for Databases 集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/mcp_toolbox"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MCP Toolbox for Databases。"
integration:
  name: Mcp toolbox for databases
  pypi: toolbox-langchain
---

# MCP Toolbox for Databases 集成




借助 MCP Toolbox 将数据库接入 LangChain 智能体。

## 概览 {#overview}

[MCP Toolbox for Databases](https://github.com/googleapis/genai-toolbox) 是面向数据库的开源 MCP 服务器，设计上兼顾企业级要求和生产环境质量。它负责处理连接池、身份验证等复杂工作，使工具的开发更简单、快速且安全。

Toolbox 工具可直接集成到 LangChain 应用中。有关 MCP Toolbox 如何
[快速
入门](https://mcp-toolbox.dev/documentation/getting-started/local_quickstart/)或
[进行配置](https://mcp-toolbox.dev/documentation/configuration/)，
请查阅
[文档](https://mcp-toolbox.dev/documentation/introduction/)。

![架构](https://raw.githubusercontent.com/googleapis/genai-toolbox/refs/heads/main/docs/en/getting-started/introduction/architecture.png)

## 配置 {#setup}

本指南假定你已完成以下准备工作：

1. 已安装 [Python 3.9+](https://wiki.python.org/moin/BeginnersGuide/Download) 和 [pip](https://pip.pypa.io/en/stable/installation/)。
2. 已安装 [PostgreSQL 16+ 和 `psql` 命令行客户端](https://www.postgresql.org/download/)。

### 1. 配置数据库 {#1-setup-your-database}

先配置 PostgreSQL 数据库。创建一个新数据库、一个供 MCP Toolbox 专用的用户，以及一个包含示例数据的 `hotels` 表。

使用 `psql` 命令连接 PostgreSQL。可能需要根据 PostgreSQL 的配置调整命令，例如指定主机或更换超级用户。

```bash
psql -U postgres
```

接下来，运行以下 SQL 命令创建用户和数据库，并授予必要权限：

```sql
CREATE USER toolbox_user WITH PASSWORD 'my-password';
CREATE DATABASE toolbox_db;
GRANT ALL PRIVILEGES ON DATABASE toolbox_db TO toolbox_user;
ALTER DATABASE toolbox_db OWNER TO toolbox_user;
```

使用新用户连接到刚创建的数据库：

```sql
\c toolbox_db toolbox_user
```

最后，创建 `hotels` 表并插入一些数据：

```sql
CREATE TABLE hotels(
  id            INTEGER NOT NULL PRIMARY KEY,
  name          VARCHAR NOT NULL,
  location      VARCHAR NOT NULL,
  price_tier    VARCHAR NOT NULL,
  booked        BIT     NOT NULL
);

INSERT INTO hotels(id, name, location, price_tier, booked)
VALUES
  (1, 'Hilton Basel', 'Basel', 'Luxury', B'0'),
  (2, 'Marriott Zurich', 'Zurich', 'Upscale', B'0'),
  (3, 'Hyatt Regency Basel', 'Basel', 'Upper Upscale', B'0');
```

现在可以输入 `\q` 退出 `psql`。

### 2. 安装 MCP Toolbox {#2-install-mcp-toolbox}

接下来安装 MCP Toolbox，在 `tools.yaml` 配置文件中定义工具，再启动 MCP Toolbox 服务器。

在 **macOS** 上，最简便的安装方式是使用 [Homebrew](https://formulae.brew.sh/formula/mcp-toolbox)：

```bash
brew install mcp-toolbox
```

在其他平台上，请[下载适用于你的操作系统和架构的最新版 MCP Toolbox 二进制文件](https://github.com/googleapis/genai-toolbox/releases)。

创建 `tools.yaml` 文件，用来定义 MCP Toolbox 可以连接的数据源和可向智能体提供的工具。在生产环境中，务必通过环境变量提供密钥。

```yaml
sources:
  my-pg-source:
    kind: postgres
    host: 127.0.0.1
    port: 5432
    database: toolbox_db
    user: toolbox_user
    password: my-password

tools:
  search-hotels-by-location:
    kind: postgres-sql
    source: my-pg-source
    description: Search for hotels based on location.
    parameters:
      - name: location
        type: string
        description: The location of the hotel.
    statement: SELECT id, name, location, price_tier FROM hotels WHERE location ILIKE '%' || $1 || '%';
  book-hotel:
    kind: postgres-sql
    source: my-pg-source
    description: >-
        Book a hotel by its ID. If the hotel is successfully booked, returns a confirmation message.
    parameters:
      - name: hotel_id
        type: integer
        description: The ID of the hotel to book.
    statement: UPDATE hotels SET booked = B'1' WHERE id = $1;

toolsets:
  hotel_toolset:
    - search-hotels-by-location
    - book-hotel
```

接下来，在另一个终端窗口中启动 MCP Toolbox 服务器。如果通过 Homebrew 安装，直接运行 `toolbox` 即可。如果是手动下载二进制文件，则需要在保存它的目录下运行 `./toolbox`：

```bash
toolbox --tools-file "tools.yaml"
```

MCP Toolbox 默认在 `http://127.0.0.1:5000` 上启动。修改 `tools.yaml` 文件时，它会自动热重载。

## 实例化 {#instantiation}

```python
!pip install toolbox-langchain
```

```python
from toolbox_langchain import ToolboxClient

with ToolboxClient("http://127.0.0.1:5000") as client:
    search_tool = await client.aload_tool("search-hotels-by-location")
```

## 调用 {#invocation}

```python
from toolbox_langchain import ToolboxClient

with ToolboxClient("http://127.0.0.1:5000") as client:
    search_tool = await client.aload_tool("search-hotels-by-location")
    results = search_tool.invoke({"location": "Basel"})
    print(results)
```

```json
[{"id":1,"location":"Basel","name":"Hilton Basel","price_tier":"Luxury"},{"id":3,"location":"Basel","name":"Hyatt Regency Basel","price_tier":"Upper Upscale"}]
```

## 在智能体中使用 {#use-within-an-agent}

接下来安装所需的 LangChain 软件包，再创建一个可调用之前定义的 MCP Toolbox 工具的智能体。

```python
pip install -qU toolbox-langchain langgraph langchain-google-vertexai
```

安装软件包后即可定义智能体。下面用 `ChatVertexAI` 作为模型，用 `ToolboxClient` 加载工具。`langchain.agents` 中的 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 可创建能够判断该调用哪些工具的智能体。

**注意：**执行以下代码前，请确保 MCP Toolbox 服务器正在另一个终端中运行。

```python
from langchain.agents import create_agent
from langchain_google_vertexai import ChatVertexAI
from langgraph.checkpoint.memory import MemorySaver
from toolbox_langchain import ToolboxClient


prompt = """
You're a helpful hotel assistant. You handle hotel searching and booking.
When the user searches for a hotel, list the full details for each hotel found: id, name, location, and price tier.
Always use the hotel ID for booking operations.
For any bookings, provide a clear confirmation message.
Don't ask for clarification or confirmation from the user; perform the requested action directly.
"""


async def run_queries(agent_executor):
    config = {"configurable": {"thread_id": "hotel-thread-1"}}

    # --- Query 1: Search for hotels ---
    query1 = "I need to find a hotel in Basel."
    print(f'\n--- USER: "{query1}" ---')
    inputs1 = {"messages": [("user", prompt + query1)]}
    async for event in agent_executor.astream_events(
        inputs1, config=config, version="v2"
    ):
        if event["event"] == "on_chat_model_end" and event["data"]["output"].content:
            print(f"--- AGENT: ---\n{event['data']['output'].content}")

    # --- Query 2: Book a hotel ---
    query2 = "Great, please book the Hyatt Regency Basel for me."
    print(f'\n--- USER: "{query2}" ---')
    inputs2 = {"messages": [("user", query2)]}
    async for event in agent_executor.astream_events(
        inputs2, config=config, version="v2"
    ):
        if event["event"] == "on_chat_model_end" and event["data"]["output"].content:
            print(f"--- AGENT: ---\n{event['data']['output'].content}")
```

## 运行智能体 {#run-the-agent}

```python
async def main():
    await run_hotel_agent()


async def run_hotel_agent():
    model = ChatVertexAI(model_name="gemini-4-hydrogen")

    # Load the tools from the running MCP Toolbox server
    async with ToolboxClient("http://127.0.0.1:5000") as client:
        tools = await client.aload_toolset("hotel_toolset")

        agent = create_agent(model, tools, checkpointer=MemorySaver())

        await run_queries(agent)


await main()
```

现在，LangChain 智能体已通过 MCP Toolbox 成功连接到本地数据库！🥳

---

## API 参考 {#api-reference}

此集成的主要类是 `ToolboxClient`。

更多信息请参阅以下资源：

- [Toolbox 官方文档](https://mcp-toolbox.dev/)
- [Toolbox GitHub 仓库](https://github.com/googleapis/genai-toolbox)
- [Toolbox 的 LangChain SDK](https://github.com/googleapis/mcp-toolbox-python-sdk/tree/main/packages/toolbox-langchain)

MCP Toolbox 提供多种功能，简化面向数据库的生成式 AI 工具开发：

- [经身份验证的参数](https://mcp-toolbox.dev/documentation/configuration/tools/)：将工具输入自动绑定到 OIDC 令牌中的值，便于执行敏感查询并避免数据泄露。
- [经授权的调用](https://mcp-toolbox.dev/documentation/configuration/tools/)：根据用户的身份验证令牌限制对工具的访问。
- [OpenTelemetry](https://mcp-toolbox.dev/documentation/monitoring/telemetry/)：使用 [OpenTelemetry](https://opentelemetry.io/docs/) 获取 MCP Toolbox 的指标和追踪。

## 社区与支持 {#community-and-support}

欢迎加入社区：

- ⭐️ 访问 [GitHub 仓库](https://github.com/googleapis/genai-toolbox)开始使用并关注更新。
- 📚 查看[官方文档](https://mcp-toolbox.dev/documentation/introduction/)，了解更高级的功能与配置。
- 💬 加入我们的 [Discord 服务器](https://discord.com/invite/a4XjGqtmnG)，与社区成员交流、提问。
