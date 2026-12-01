---
title: Contributing integrations
titleZh: 贡献集成
source: https://docs.langchain.com/oss/python/contributing/integrations-langchain
status: translated
descriptionZh: 选择集成类型，完成实现与测试，发布并在文档目录中列出。
---

# 贡献集成

**集成是 LangChain 的核心组成部分。**

LangChain 为构建大语言模型应用所需的多种组件（例如语言模型、向量存储）提供标准接口。实现新集成可以丰富 LangChain 生态，让数百万开发者发现你的服务。

> [!WARNING]
>
> 不能通过向任何 `langchain-ai` 仓库提交拉取请求来加入新集成。所有新集成都必须作为独立软件包发布到 PyPI（例如 `langchain-yourprovider`）。只有在文档中列出已发布的软件包时，才应向 `langchain-ai` 仓库提交拉取请求：下载量表格的条目使用 YAML；符合[托管指南资格](/oss/python/contributing/publish-langchain#eligibility-for-hosted-guides)时，可以提交托管指南。

## 为什么实现 LangChain 集成？ {#why-implement-a-langchain-integration}

<CardGroup cols={3}>
<Card title="便于发现">
LangChain 是使用最广泛的大语言模型应用开发框架，每月下载量超过 2 亿。
</Card>
<Card title="相互替换">
LangChain 组件提供统一接口。开发者可以轻松替换组件，包括将原有组件换成你提供的集成。
</Card>
<Card title="最佳实践">
统一接口使采用流式输出、异步处理等最佳实践更容易，从而改善开发体验与应用性能。
</Card>
</CardGroup>

## 建议集成的组件 {#components-to-integrate}

虽然任何组件都可以集成到 LangChain，但我们更鼓励以下类型：

**推荐 ✅**

- [**聊天模型**](/oss/python/integrations/chat)：使用最广泛的组件类型。
- [**工具和工具包**](/oss/python/integrations/tools)：为智能体提供所需能力。
- [**检索器**](/oss/python/integrations/retrievers)：RAG 应用的核心组件。
- [**嵌入模型**](/oss/python/integrations/embeddings)：向量运算的基础。
- [**向量存储**](/oss/python/integrations/vectorstores)：对语义搜索很重要。
- [**中间件**](/oss/python/integrations/middleware)：通过钩子扩展智能体行为。
- [**沙箱**](/oss/python/deepagents/sandboxes)：在 Deep Agents 中安全执行代码。

**不推荐 ❌**

- **大语言模型（文本补全模型）**：已弃用，请改用[聊天模型](/oss/python/integrations/chat)。
- [**文档加载器**](/oss/python/integrations/document_loaders)：维护负担较重。
- [**键值存储**](/oss/python/integrations/stores)：使用较少。
- **文档转换器**：使用场景较少。
- **模型缓存**：属于基础设施。
- **图**：抽象较复杂。
- **消息历史记录**：属于存储抽象。
- **回调**：属于系统层组件。
- **聊天记录加载器**：需求较少。
- **适配器**：适用于少数边缘场景。

## 如何贡献集成 {#how-to-contribute-an-integration}

**1. 实现软件包**

<Card title="如何实现 LangChain 集成" href="/oss/python/contributing/implement-langchain">
</Card>

**2. 通过标准测试**

如果适用，在集成中实现对 LangChain [标准测试套件](/oss/python/contributing/standard-tests-langchain)的支持，并确保测试通过。

**3. 发布集成**

<Card title="如何发布集成" href="/oss/python/contributing/publish-langchain">
</Card>

**4. 在目录中列出集成**

在 LangChain [文档仓库](https://github.com/langchain-ai/docs)中按对应流程提交，让用户能找到软件包。托管指南仅对有限的集成开放，大多数集成通过 YAML 记录。

> [accordion] 如何在目录中列出集成
>
> **默认方式（每月下载量低于 5 万，且未被推荐）：** 提交[集成目录登记议题](https://github.com/langchain-ai/docs/issues/new?template=06-integration-submission.yml)。维护者添加 `integration-run` 标签后，自动流程会创建一个拉取请求，在 [`scripts/data/integration_external_docs.yaml`](https://github.com/langchain-ai/docs/blob/main/scripts/data/integration_external_docs.yaml) 中添加一行。名称列指向 `docs_url`，优先使用合作方的文档，其次为 GitHub，再其次为 PyPI 或 npm。不要自行创建目录登记拉取请求，也不要新增 MDX 页面；自动流程会关闭这类请求，引导你使用议题表单。
>
> **托管指南（每月下载量达到 5 万，或被维护者推荐）：** 使用对应的模板，在 `src/oss/python/integrations/<component_type>/` 下创建页面：
>
> - [聊天模型](https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/chat/TEMPLATE.mdx)
> - [工具和工具包](https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/tools/TEMPLATE.mdx)
> - [中间件](https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/middleware/TEMPLATE.mdx)
> - [向量存储](https://github.com/langchain-ai/docs/blob/main/src/oss/python/integrations/vectorstores/TEMPLATE.mdx)
>
> 完整步骤、资格条件和拒绝标准见[发布集成](/oss/python/contributing/publish-langchain#make-your-integration-discoverable)。

**5. 联合推广**

可选择与 LangChain 团队合作[联合推广](/oss/python/contributing/comarketing)。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/integrations-langchain.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
