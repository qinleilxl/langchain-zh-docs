---
title: "Deployment"
titleZh: "部署"
source: https://docs.langchain.com/oss/javascript/langchain/deploy
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 部署

> 用 LangSmith Cloud 或 JavaScript 框架与托管平台，将 LangChain 智能体部署到生产环境。

准备将 LangChain 智能体部署到生产环境时，请选择适合技术栈的托管方式。**[LangSmith Cloud](https://docs.langchain.com/langsmith/deploy-to-cloud.md)** 为有状态、长时间运行的智能体提供全托管基础设施，支持持久化状态和后台执行。

你也可以通过同一套[智能体流式传输协议（Agent Streaming Protocol）](https://github.com/langchain-ai/agent-protocol/tree/main/streaming)，部署到 Next.js、SvelteKit、Nuxt、Cloudflare Workers、Deno Deploy 等 **JavaScript 框架和平台**。

**框架与平台**

[查看全部指南](https://docs.langchain.com/langsmith/deploy-frameworks-and-platforms.md)

<CardGroup cols={3}>
<Card title="LangSmith" href="https://docs.langchain.com/langsmith/deploy-vite-langsmith.md" cta="打开指南" rich>
![](https://mintcdn.com/langchain-5e9cc07a/ZPKed1feKJ8F6LVo/images/providers/light/langchain.svg?fit=max\&auto=format\&n=ZPKed1feKJ8F6LVo\&q=85\&s=b910ed9cd0b6b8adb4b6da400882e92c)
</Card>

<Card title="Next.js" href="https://docs.langchain.com/langsmith/deploy-nextjs.md" cta="打开指南" rich>
![](https://mintcdn.com/langchain-5e9cc07a/h9vvRKKSgCSjvd_Y/images/providers/light/nextjs.svg?fit=max\&auto=format\&n=h9vvRKKSgCSjvd_Y\&q=85\&s=4f3336e9534db50f25f87173a41322d5)
</Card>

<Card title="SvelteKit" href="https://docs.langchain.com/langsmith/deploy-sveltekit.md" cta="打开指南" rich>
![](https://mintcdn.com/langchain-5e9cc07a/h9vvRKKSgCSjvd_Y/images/providers/light/svelte.svg?fit=max\&auto=format\&n=h9vvRKKSgCSjvd_Y\&q=85\&s=07e7e35c40e4522f739feea9ef3e33b7)
</Card>

<Card title="Nuxt" href="https://docs.langchain.com/langsmith/deploy-nuxt.md" cta="打开指南" rich>
![](https://mintcdn.com/langchain-5e9cc07a/h9vvRKKSgCSjvd_Y/images/providers/light/nuxt.svg?fit=max\&auto=format\&n=h9vvRKKSgCSjvd_Y\&q=85\&s=5d965ed1f93f51ac604e66b935a65368)
</Card>

<Card title="Cloudflare" href="https://docs.langchain.com/langsmith/deploy-cloudflare-workers.md" cta="打开指南" rich>
![](https://mintcdn.com/langchain-5e9cc07a/h9vvRKKSgCSjvd_Y/images/providers/light/cloudflare.svg?fit=max\&auto=format\&n=h9vvRKKSgCSjvd_Y\&q=85\&s=ae129fcbfc78ccaece42b1c4d3699311)
</Card>

<Card title="Deno" href="https://docs.langchain.com/langsmith/deploy-deno.md" cta="打开指南" rich>
![](https://mintcdn.com/langchain-5e9cc07a/Tz8fh3A43FeUPf69/images/providers/light/deno.svg?fit=max\&auto=format\&n=Tz8fh3A43FeUPf69\&q=85\&s=8d213b0000104542fcaa7ab160595224)
</Card>
</CardGroup>

> [!TIP]
>
> 除了 Cloud，LangSmith 还支持[混合部署](https://docs.langchain.com/langsmith/hybrid.md)、[独立服务器](https://docs.langchain.com/langsmith/deploy-standalone-server.md)、[带控制平面的自托管](https://docs.langchain.com/langsmith/deploy-with-control-plane.md)等方式。详见 [部署智能体](https://docs.langchain.com/langsmith/deploy-overview.md)。

## LangSmith Cloud {#langsmith-cloud}

本节演示如何从 GitHub 仓库将智能体部署到 LangSmith Cloud。LangSmith 负责基础设施、扩缩容和运维。

### 前置条件 {#prerequisites}

开始前，请准备好以下内容：

* [GitHub 账号](https://github.com/)
* [LangSmith 账号](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deploy)（可免费注册）

### 部署智能体 {#deploy-your-agent}

#### 1. 在 GitHub 上创建仓库 {#1-create-a-repository-on-github}

要部署到 LangSmith，应用代码必须存放在 GitHub 仓库中，公开和私有仓库均可。按[本地服务器设置指南](https://docs.langchain.com/oss/javascript/langchain/studio.md)操作，先确认应用兼容 LangGraph，再将代码推送到仓库。

#### 2. 部署到 LangSmith {#2-deploy-to-langsmith}

<Steps>
<Step title="打开 Agent Servers">

登录 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=snippets-oss-deploy-js)，在左侧栏选择 **Agent Servers**。
</Step>
<Step title="创建智能体服务器">

点击 **+ Agent Server**，在打开的面板中填写必填字段。
</Step>
<Step title="关联仓库">

如果是首次使用，或者要添加一个尚未连接的私有仓库，请点击 **Add new account**，按提示连接 GitHub 账号。
</Step>
<Step title="部署仓库">

选择应用所在的仓库，点击 **Submit** 开始部署。部署可能需要约 15 分钟，可在 **Agent Server details** 视图中查看状态。
</Step>
</Steps>

#### 3. 在 Studio 中测试应用 {#3-test-your-application-in-studio}

应用部署完成后：

1. 选择刚创建的智能体服务器，查看详细信息。
2. 点击右上角的 **Studio**。Studio 会打开并显示你的图。

<a id="4-get-the-api-url-for-your-deployment"></a>

#### 4. 获取智能体服务器的 API 地址 {#4-get-the-api-url-for-your-agent-server}

在 LangSmith 的 **Agent Server details** 视图中找到 **URL** 一行，点击 **Copy Agent Server URL** 将地址复制到剪贴板。

#### 5. 测试 API {#5-test-the-api}

现在可以测试 API：

> [tab] JavaScript
>
> 1. 安装 LangGraph JS：
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/langgraph-sdk
> ```
>
> 2. 向智能体发送消息：
>
> ```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const { Client } = await import("@langchain/langgraph-sdk");
>
> const client = new Client({ apiUrl: "your-deployment-url", apiKey: "your-langsmith-api-key" });
>
> const streamResponse = client.runs.stream(
>     null,    // Threadless run
>     "agent", // Name of agent. Defined in langgraph.json.
>     {
>         input: {
>             "messages": [
>                 { "role": "user", "content": "What is LangGraph?"}
>             ]
>         },
>         streamMode: "messages",
>     }
> );
>
> for await (const chunk of streamResponse) {
>     console.log(`Receiving new event of type: ${chunk.event}...`);
>     console.log(JSON.stringify(chunk.data));
>     console.log("\n\n");
> }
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
> LangSmith 还支持自托管、混合部署等托管方式。详见[平台设置概览](https://docs.langchain.com/langsmith/platform-setup.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/deploy.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
