---
title: "Comparison with Claude Agent SDK"
titleZh: "与 Claude Agent SDK 对比"
source: "https://docs.langchain.com/oss/python/deepagents/comparison"
descriptionZh: "对比 LangChain Deep Agents、Managed Deep Agents 和 Claude Agent SDK，为你的使用场景选择合适的工具。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 与 Claude Agent SDK 对比

> 对比 LangChain Deep Agents、Managed Deep Agents 和 Claude Agent SDK，为你的使用场景选择合适的工具。

本页对比 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md) 与 [Claude Agent SDK](https://platform.anthropic.com/docs/en/agent-sdk/overview)。两者都是用于构建自定义智能体的运行框架，但在执行环境、部署方式和对供应商的依赖方面，各有取舍。

> [!NOTE]
>
> [OpenSWE](https://github.com/langchain-ai/open-swe) 和 [LangSmith Fleet](https://docs.langchain.com/langsmith/fleet/index.md) 已在生产环境中使用 Deep Agents。

## 快速对照 {#at-a-glance}

| | **Deep Agents** | **Claude Agent SDK** |
| - | - | - |
| **智能体运行位置** | 在沙盒中运行，或在沙盒外运行、远程执行命令 | 在沙盒中运行 |
| **执行后端** | [SDK](https://docs.langchain.com/oss/python/deepagents/backends.md) 的后端可插拔，支持本地、虚拟文件系统、远程沙盒或自定义后端。[Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md) 使用在项目中声明的一个托管沙盒。 | 智能体所在沙盒的本地文件系统 |
| **模型提供商** | 任意提供商，包括 Anthropic、OpenAI、Google 以及 100 多个其他提供商 | Claude（Anthropic、Bedrock、Vertex、Azure） |
| **按提供商或模型调优** | [运行框架配置描述](https://docs.langchain.com/oss/python/deepagents/profiles.md)（测试版）：将系统提示词、工具、中间件和子智能体的调整组织为声明式配置，并针对提供商或具体模型注册 | 在每个模型调用处用代码配置 |
| **部署** | 默认使用 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md)（在 LangSmith 上执行 `mda deploy`）；也可通过 [`langgraph build`](https://docs.langchain.com/langsmith/cli#build) 构建[独立镜像](https://docs.langchain.com/langsmith/deploy-standalone-server.md)并自行托管。 | [自行托管](https://code.claude.com/docs/en/agent-sdk/hosting)，自行搭建服务器、身份验证和流式传输层。[Claude managed agents](https://platform.claude.com/docs/en/managed-agents/overview) 是另一款产品。 |
| **多租户支持** | [内置](https://docs.langchain.com/oss/python/deepagents/going-to-production#multi-tenancy)：限定范围的线程、按用户分配的沙盒和 RBAC。Managed Deep Agents 还提供[身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)与按用户分配的连接。 | 需要自行实现 |
| **许可证** | MIT | MIT（Claude Code 本身是专有软件） |

## 主要差异 {#main-differences}

### 智能体与执行环境 {#agent-and-execution-environment}

[将智能体连接到沙盒有两种模式](https://www.langchain.com/blog/the-two-patterns-by-which-agents-connect-sandboxes)：让智能体*在沙盒内*运行，或在沙盒外运行并**把沙盒作为工具**使用。

Claude Agent SDK 仅支持第一种模式。智能体在沙盒内运行，工具访问的是沙盒的本地文件系统。Anthropic 托管的 [Claude managed agents](https://platform.claude.com/docs/en/managed-agents/overview) 则使用解耦模式，这也反映了生产智能体架构的发展方向。

Deep Agents 支持两种模式。使用 [Deep Agents SDK](https://docs.langchain.com/oss/python/deepagents/overview.md#self-host-with-the-sdk) 时，可选择相应的[后端](https://docs.langchain.com/oss/python/deepagents/backends.md#quickstart)搭配使用：

* 在沙盒内运行智能体，方式与 Claude Agent SDK 相同。
* 在长期运行的容器中运行智能体，[把远程沙盒作为工具使用](https://www.langchain.com/blog/the-two-patterns-by-which-agents-connect-sandboxes)，通过网络执行命令。
* 测试时切换到虚拟文件系统，或针对自有基础设施使用自定义后端。

若使用 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)，沙盒生命周期由 LangSmith 管理。你在项目中声明沙盒，托管运行时负责创建、制作快照，以及在空闲时停止沙盒。

### 多租户支持 {#multi-tenancy}

应用投入生产后，通常要向多个最终用户开放，并为不同用户隔离执行环境。

在 Claude Agent SDK 中，SDK 将智能体与它的沙盒绑定。若要给每位用户提供隔离的执行环境，需要自行构建一层 API，为每位用户创建沙盒、追踪归属，并在使用后拆除沙盒。

Deep Agents 可直接处理这一点：在运行框架中配置[每位用户或每个助手的沙盒](https://docs.langchain.com/oss/python/deepagents/going-to-production#lifecycle)，同时获得限定范围的线程、运行历史和 [RBAC](https://docs.langchain.com/oss/python/deepagents/going-to-production#role-based-access-control)。如果使用 [LangSmith Sandbox](https://docs.langchain.com/langsmith/sandbox-auth-proxy.md)，还会内置身份验证代理，让最终用户从沙盒调用第三方 API，无需你为每位用户配置凭据。

Managed Deep Agents 在此基础上提供托管的调用者[身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)和采用 OAuth 的[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。最终用户可以自行授权账户，无需你为每人存储凭据。

### 生产用智能体服务器 {#a-production-agent-server}

如果要将[自行托管的 Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/hosting) 应用提供给最终用户，你需要自己编写 HTTP/WebSocket 或 SSE 服务器，以调用智能体、流式返回令牌并管理对话线程。你还要自行运行并保护该服务器。

Deep Agents 部署内置[智能体服务器](https://docs.langchain.com/langsmith/agent-server.md)，提供流式端点、线程管理、运行历史、Webhook 和[身份验证](https://docs.langchain.com/langsmith/auth.md)。

使用 Managed Deep Agents 时，每个部署都运行在 Agent Server 上，无需你自行维护服务器。你可以使用 Agent Server API、线程、运行、流式传输及 [MCP 端点](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-endpoint.md)。参见 [Managed Deep Agents 概览](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md)。

### 托管云与自行托管 {#managed-cloud-or-self-hosted}

Claude Agent SDK 部署采用[自行托管](https://code.claude.com/docs/en/agent-sdk/hosting)方式。该 SDK 与 [Claude managed agents](https://platform.claude.com/docs/en/managed-agents/overview) 是不同的产品。为 SDK 编写的代码不能直接部署到托管产品。

Deep Agents 有两种运行模式，工具、中间件和子智能体可原样迁移：

* **托管**：使用 LangSmith 中的 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 创建、运行和运维深度智能体。后端、存储与检查点组件由托管运行时管理。指令、技能与记忆保存在项目文件和 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md) 中。参见[与 Deep Agents 的关系](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md#relationship-to-deep-agents)。
* **自行托管**：自行运行 [Deep Agents SDK](https://docs.langchain.com/oss/python/deepagents/overview.md#self-host-with-the-sdk)，或用 [`langgraph build`](https://docs.langchain.com/langsmith/cli#build) 构建可以部署到任意环境的[独立 Docker 镜像](https://docs.langchain.com/langsmith/deploy-standalone-server.md)。

如果已使用 SDK 构建智能体，且希望迁移到托管运行时，请参阅[从 Deep Agents 迁移](https://docs.langchain.com/langsmith/python/managed-deep-agents-migrate.md)。

> [!TIP]
>
> 如果需要支持任意模型提供商的无代码托管智能体平台，可以使用 [LangSmith Fleet](https://docs.langchain.com/langsmith/fleet/index.md)。[Claude managed agents](https://platform.claude.com/docs/en/managed-agents/overview) 仅支持 Anthropic 生态。

### 大语言模型 {#llm}

Claude Agent SDK 将模型、后端和部署捆绑在一起，并对三者之间的配合做了优化。

Deep Agents 允许分别选择模型提供商、执行后端和部署目标。如需更多托管能力，Managed Deep Agents 仍能保留模型选择的灵活性，并由 LangSmith 托管运行时。采用这个框架后，你仍能灵活选择模型和基础设施。

### 生态系统 {#ecosystems}

Claude Agent SDK 专门面向 Claude 和 Anthropic 的产品。Deep Agents 集成了更广的 LangChain 生态，包括用于可观测性、评估和部署的 LangSmith，并可与任意模型提供商配合。Managed Deep Agents 是同一运行框架在 LangSmith 上的托管方式。

## 小结 {#summary}

* 如果需要灵活选择模型与基础设施、开箱即用的多租户部署，以及使用同一份智能体代码在托管与自行托管间切换，请**选择 Deep Agents**。
* 如果已经使用 Anthropic 生态，并且愿意自行托管与搭建 API、身份验证和多租户层，请**选择 Claude Agent SDK**。

> [!NOTE]
>
> **发现了错误？**
>
> 此对比最初写于 2026 年 4 月 16 日。如果产品已经变化，欢迎[提交问题](https://github.com/langchain-ai/docs/issues)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/comparison.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
