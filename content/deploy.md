---
title: Deployment
titleZh: 部署
source: https://docs.langchain.com/oss/python/langchain/deploy
status: translated
---

> **文档索引**
> 在 [LangChain 文档索引](https://docs.langchain.com/llms.txt)中查看上游文档的完整目录。

# 部署

> 使用 LangSmith Cloud，或通过 JavaScript 框架与托管平台，将 LangChain 智能体部署到生产环境。

准备把 LangChain 智能体部署到生产环境时，请选择适合现有技术栈的托管方式。**[LangSmith Cloud](https://docs.langchain.com/langsmith/deploy-to-cloud.md)** 提供完全托管的基础设施，适用于需要持久化状态、能在后台执行的长时间运行智能体。

> [!TIP]
>
> 除了云托管，LangSmith 还支持[混合部署](https://docs.langchain.com/langsmith/hybrid.md)、[独立服务器](https://docs.langchain.com/langsmith/deploy-standalone-server.md)和[带控制平面的自托管部署](https://docs.langchain.com/langsmith/deploy-with-control-plane.md)。详见 [部署智能体](https://docs.langchain.com/langsmith/deploy-overview.md)。

## LangSmith Cloud {#langsmith-cloud}

本节说明如何通过 GitHub 仓库将智能体部署到 LangSmith Cloud。基础设施、扩缩容和日常运维由 LangSmith 负责。

### 前置条件 {#prerequisites}

开始之前，请准备以下账号：

- [GitHub 账号](https://github.com/)
- [LangSmith 账号](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deploy)（可免费注册）

### 部署智能体 {#deploy-your-agent}

#### 1. 在 GitHub 上创建仓库 {#1-create-a-repository-on-github}

部署到 LangSmith 的应用代码必须保存在 GitHub 仓库中，公开或私有仓库均可。按本快速入门操作时，请先参照[本地服务器配置指南](https://docs.langchain.com/oss/python/langchain/studio.md)，确认应用与 LangGraph 兼容，再将代码推送到仓库。

#### 2. 部署到 LangSmith {#2-deploy-to-langsmith}

**1. 打开智能体服务器（Agent Servers）**

登录 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=snippets-oss-deploy-py)，在左侧栏选择 **Agent Servers**。

**2. 创建智能体服务器（Agent Server）**

点击 **+ Agent Server**，在打开的面板中填写必填字段。

**3. 关联仓库**

如果这是首次使用，或者要添加之前未关联过的私有仓库，请点击 **Add new account**，按提示连接你的 GitHub 账号。

**4. 部署仓库**

选择应用所在的仓库，点击 **Submit** 开始部署。部署大约需要 15 分钟，可以在 **Agent Server details** 页面查看状态。

#### 3. 在 Studio 中测试应用 {#3-test-your-application-in-studio}

部署完成后：

1. 选择刚创建的 Agent Server，打开详情。
2. 点击右上角的 **Studio** 按钮，在 Studio 中查看你的图（graph）。

#### 4. 获取智能体服务器的 API 地址 {#4-get-the-api-url-for-your-agent-server}

在 LangSmith 的 **Agent Server details** 页面找到 **URL** 一栏。点击 **Copy Agent Server URL** 将地址复制到剪贴板。

#### 5. 测试 API {#5-test-the-api}

现在可以测试 API：

> [tab] Python
>
> 1. 安装 LangGraph Python SDK：
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U langgraph-sdk
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langgraph-sdk
> ```
>
> 2. 向智能体发送一条消息：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph_sdk import get_sync_client # or get_client for async
>
> client = get_sync_client(url="your-deployment-url", api_key="your-langsmith-api-key")
>
> for chunk in client.runs.stream(
>     None,    # Threadless run
>     "agent", # Name of agent. Defined in langgraph.json.
>     input={
>         "messages": [{
>             "role": "human",
>             "content": "What is LangGraph?",
>         }],
>     },
>     stream_mode="updates",
> ):
>     print(f"Receiving new event of type: {chunk.event}...")
>     print(chunk.data)
>     print("\n\n")
> ```

> [tab] REST API
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> curl -s --request POST \
>     --url <DEPLOYMENT_URL>/runs/stream \
>     --header 'Content-Type: application/json' \
>     --header "X-Api-Key: <LANGSMITH API KEY> \
>     --data "{
>         \"assistant_id\": \"agent\", `# Name of agent. Defined in langgraph.json.`
>         \"input\": {
>             \"messages\": [
>                 {
>                     \"role\": \"human\",
>                     \"content\": \"What is LangGraph?\"
>                 }
>             ]
>         },
>         \"stream_mode\": \"updates\"
>     }"
> ```

> [!TIP]
>
> LangSmith 还支持自托管和混合部署等方式。详见[平台配置概览](https://docs.langchain.com/langsmith/platform-setup.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/deploy.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
