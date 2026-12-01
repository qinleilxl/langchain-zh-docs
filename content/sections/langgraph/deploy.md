---
title: "Deployment"
titleZh: "部署"
source: "https://docs.langchain.com/oss/python/langgraph/deploy"
descriptionZh: "使用 LangSmith Cloud，或借助 JavaScript 框架和托管平台，将 LangGraph 智能体部署到生产环境。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 部署

> 使用 LangSmith Cloud，或借助 JavaScript 框架和托管平台，将 LangGraph 智能体部署到生产环境。

准备将 LangGraph 智能体部署到生产环境时，请选择适合你的技术栈的托管模式。**[LangSmith Cloud](https://docs.langchain.com/langsmith/deploy-to-cloud.md)** 提供全托管基础设施，适用于长时间运行的有状态智能体，支持状态持久化和后台执行。

> [!TIP]
>
> 除 Cloud 之外，LangSmith 也支持[混合部署](https://docs.langchain.com/langsmith/hybrid.md)、[独立服务器](https://docs.langchain.com/langsmith/deploy-standalone-server.md)和[带控制平面的自托管部署](https://docs.langchain.com/langsmith/deploy-with-control-plane.md)。详情见 [LangSmith Agent Server 概览](https://docs.langchain.com/langsmith/deployment.md)。

## LangSmith Cloud {#langsmith-cloud}

本节介绍如何从 GitHub 仓库把智能体部署到 LangSmith Cloud。LangSmith 负责基础设施、扩缩容和运维。

### 开始前的准备 {#prerequisites}

开始之前，请准备：

* 一个 [GitHub 账号](https://github.com/)。
* 一个 [LangSmith 账号](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-deploy)（可免费注册）。

### 部署智能体 {#deploy-your-agent}

#### 1. 在 GitHub 上创建仓库 {#1-create-a-repository-on-github}

要部署到 LangSmith，应用代码必须位于 GitHub 仓库中。公开仓库和私有仓库均受支持。请先按[本地服务器配置指南](https://docs.langchain.com/oss/python/langgraph/studio.md#set-up-local-agent-server)确认应用与 LangGraph 兼容，再把代码推送到仓库。

#### 2. 部署到 LangSmith {#2-deploy-to-langsmith}

**1. 打开 Agent Servers**

登录 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-deploy)，在左侧栏选择 **Agent Servers**。

**2. 创建 Agent Server**

点击 **+ Agent Server**，在打开的面板中填写必填字段。

**3. 关联仓库**

如果你是首次使用，或要添加尚未连接的私有仓库，请点击 **Add new account**，按提示连接你的 GitHub 账号。

**4. 部署仓库**

选择应用所在的仓库，点击 **Submit** 开始部署。部署大约需要 15 分钟；你可以在 **Agent Server details** 页面查看进度。

#### 3. 在 Studio 中测试应用 {#3-test-your-application-in-studio}

应用部署完毕后：

1. 选择刚创建的 Agent Server，打开详情。
2. 点击右上角的 **Studio**。Studio 会打开并显示你的图。

#### 4. 获取 Agent Server 的 API URL {#4-get-the-api-url-for-your-agent-server}

在 LangSmith 的 **Agent Server details** 页面中找到 **URL** 一行，点击 **Copy Agent Server URL** 把地址复制到剪贴板。

#### 5. 测试 API {#5-test-the-api}

现在可以测试 API：

> [tab] Python
>
> 1. 安装 LangGraph SDK：
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langgraph-sdk
> ```
>
> 2. 向智能体发送消息：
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

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/deploy.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
