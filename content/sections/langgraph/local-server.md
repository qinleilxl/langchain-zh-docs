---
title: "Run a local server"
titleZh: "运行本地服务器"
source: "https://docs.langchain.com/oss/python/langgraph/local-server"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 运行本地服务器

本指南介绍如何在本地运行 LangGraph 智能体。

## 开始前的准备 {#prerequisites}

开始前，请准备：

* [LangSmith](https://smith.langchain.com/settings) 的 API 密钥。可免费注册。

## 1. 安装 LangGraph CLI {#1-install-the-langgraph-cli}

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Python >= 3.11 is required.
pip install -U "langgraph-cli[inmem]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Python >= 3.11 is required.
uv add "langgraph-cli[inmem]"
```

## 2. 创建 LangGraph 智能体 {#2-create-a-langgraph-agent}

使用 [`new-langgraph-project-python` 模板](https://github.com/langchain-ai/new-langgraph-project)创建智能体代码。模板演示了一张只有一个节点的图，可以在上面添加自己的逻辑。

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
langgraph new path/to/your/app --template new-langgraph-project-python
```

> [!TIP]
>
> **其他模板**
> 如果运行 `langgraph new` 时不指定模板，命令会显示交互式菜单，让你从列表选择模板。

## 3. 安装依赖 {#3-install-dependencies}

在新建 LangGraph 应用的根目录中，以可编辑模式（`edit`）安装依赖，这样服务器会使用你的本地改动：

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
cd path/to/your/app
pip install -e .
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
cd path/to/your/app
uv sync
```

## 4. 创建 `.env` 文件 {#4-create-a-env-file}

> [!NOTE]
>
> 在[基于智能体的工作区](https://docs.langchain.com/langsmith/agent-registry.md)中，先[创建一个智能体](https://docs.langchain.com/langsmith/create-an-agent.md)，再发送追踪记录。使用[智能体寻址](https://docs.langchain.com/langsmith/log-traces-to-agent.md)选择智能体标识和环境。如果集成要求 `project_name`，可以用所选环境的 [`tracer_session_name`](https://docs.langchain.com/langsmith/create-an-agent#use-an-environment-project) 作为兼容值。

在新应用的根目录中可以找到 `.env.example`。在同一目录下创建 `.env` 文件，将 `.env.example` 的内容复制进去，再填入所需的 API 密钥：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
LANGSMITH_API_KEY=lsv2...
LANGSMITH_AGENT_ID="<your-agent-id>"
LANGSMITH_AGENT_ENVIRONMENT="local"
```

## 5. 启动 Agent Server {#5-launch-agent-server}

在本地启动 LangGraph API 服务器：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
langgraph dev
```

示例输出：

```
INFO:langgraph_api.cli:

        Welcome to

╦  ┌─┐┌┐┌┌─┐╔═╗┬─┐┌─┐┌─┐┬ ┬
║  ├─┤││││ ┬║ ╦├┬┘├─┤├─┘├─┤
╩═╝┴ ┴┘└┘└─┘╚═╝┴└─┴ ┴┴  ┴ ┴

- 🚀 API: http://127.0.0.1:2024
- 🎨 Studio UI: https://smith.langchain.com/studio/?baseUrl=http://127.0.0.1:2024
- 📚 API Docs: http://127.0.0.1:2024/docs

This in-memory server is designed for development and testing.
For production use, please use LangSmith Agent Server.
```

`langgraph dev` 命令以纯内存模式启动 Agent Server。此模式适合开发和测试。生产环境应部署能访问持久化存储后端的 Agent Server。详情见[平台配置概览](https://docs.langchain.com/langsmith/platform-setup.md)。

## 6. 在 Studio 中测试智能体 {#6-test-your-agent-in-studio}

[Studio](https://docs.langchain.com/langsmith/studio.md) 是专门面向智能体的界面。它能连接 LangGraph API 服务器，在本地将智能体的执行过程可视化，并支持交互和调试。打开 `langgraph dev` 输出中的 URL，即可在 Studio 中测试你的图：

```
>    - LangGraph Studio Web UI: https://smith.langchain.com/studio/?baseUrl=http://127.0.0.1:2024
```

如果 Agent Server 使用自定义主机或端口，请更新 URL 的 `baseUrl` 查询参数。例如，服务器运行在 `http://myhost:3000` 时：

```
https://smith.langchain.com/studio/?baseUrl=http://myhost:3000
```

> [accordion] Safari 兼容性
>
> Safari 对连接 localhost 服务器有限制。可给命令添加 `--tunnel` 参数来建立安全隧道：
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> langgraph dev --tunnel
> ```

## 7. 测试 API {#7-test-the-api}

> [tab] Python SDK（异步）
>
> 1. 安装 LangGraph Python SDK：
>    ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>    pip install langgraph-sdk
>    ```
> 2. 向助手发送消息（不关联线程的运行）：
>    ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>    from langgraph_sdk import get_client
>    import asyncio
>
>    client = get_client(url="http://localhost:2024")
>
>    async def main():
>        async for chunk in client.runs.stream(
>            None,  # Threadless run
>            "agent", # Name of assistant. Defined in langgraph.json.
>            input={
>            "messages": [{
>                "role": "human",
>                "content": "What is LangGraph?",
>                }],
>            },
>        ):
>            print(f"Receiving new event of type: {chunk.event}...")
>            print(chunk.data)
>            print("\n\n")
>
>    asyncio.run(main())
>    ```

> [tab] Python SDK（同步）
>
> 1. 安装 LangGraph Python SDK：
>    ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>    pip install langgraph-sdk
>    ```
> 2. 向助手发送消息（不关联线程的运行）：
>    ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>    from langgraph_sdk import get_sync_client
>
>    client = get_sync_client(url="http://localhost:2024")
>
>    for chunk in client.runs.stream(
>        None,  # Threadless run
>        "agent", # Name of assistant. Defined in langgraph.json.
>        input={
>            "messages": [{
>                "role": "human",
>                "content": "What is LangGraph?",
>            }],
>        },
>        stream_mode="messages-tuple",
>    ):
>        print(f"Receiving new event of type: {chunk.event}...")
>        print(chunk.data)
>        print("\n\n")
>    ```

> [tab] REST API
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> curl -s --request POST \
>     --url "http://localhost:2024/runs/stream" \
>     --header 'Content-Type: application/json' \
>     --data "{
>         \"assistant_id\": \"agent\",
>         \"input\": {
>             \"messages\": [
>                 {
>                     \"role\": \"human\",
>                     \"content\": \"What is LangGraph?\"
>                 }
>             ]
>         },
>         \"stream_mode\": \"messages-tuple\"
>     }"
> ```

## 后续步骤 {#next-steps}

让 LangGraph 应用在本地运行起来之后，还可以继续探索部署和进阶功能：

* [部署快速入门](https://docs.langchain.com/langsmith/deployment-quickstart.md)：用 LangSmith 部署 LangGraph 应用。

* [LangSmith](https://docs.langchain.com/langsmith/observability.md)：了解 LangSmith 的基础概念。

* [SDK 参考](https://reference.langchain.com/python/langsmith/deployment-sdk)：查阅 SDK API 参考。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/local-server.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
