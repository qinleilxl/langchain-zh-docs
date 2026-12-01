---
title: "IBM integrations"
titleZh: "IBM 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/ibm"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 IBM。"
---

# IBM 集成

本页介绍 IBM 技术在 LangChain 中的集成，包括
[IBM watsonx.ai](https://www.ibm.com/products/watsonx-ai) 平台和 DB2 数据库。

## Watsonx AI {#watsonx-ai}

IBM® watsonx.ai™ AI 工作室是 IBM [watsonx](https://www.ibm.com/watsonx)™ AI 和数据平台的一部分；
它将由[基础模型](https://www.ibm.com/products/watsonx-ai/foundation-models)驱动的新型生成式 AI 能力与传统机器学习（ML）
结合在一起，覆盖整个 AI 生命周期。可使用企业数据调优和引导模型，并通过易用的工具构建和优化高效提示，
让模型符合你的需求。借助 watsonx.ai，只需很少的时间和数据即可构建 AI 应用。
Watsonx.ai 提供：

- **多样灵活的模型选择：** 可以选择 IBM 开发的模型、开源模型和第三方模型，也可以构建自己的模型。
- **客户权益保障：** IBM 为自己开发的模型提供保障，赔偿客户因第三方知识产权索赔造成的损失。
- **端到端 AI 治理：** 企业可利用散布于各处的可信数据，扩大并加速 AI 在各业务中的应用。
- **混合云和多云部署：** IBM 让你可以将 AI 工作负载集成并部署到所选的混合云技术栈。

### 模型接口 {#model-interfaces}

<CardGroup cols={2}>
<Card title="ChatWatsonx" href="/oss/integrations/chat/ibm_watsonx" cta="快速入门" icon="message" arrow>
IBM watsonx.ai 对话模型。
</Card>
<Card title="WatsonxLLM" href="/oss/integrations/llms/ibm_watsonx" cta="快速入门" icon="cursor-text" arrow>
IBM watsonx.ai 文本补全模型（旧版）。
</Card>
<Card title="WatsonxEmbeddings" href="/oss/integrations/embeddings/ibm_watsonx" cta="快速入门" icon="stack-2" arrow>
IBM watsonx.ai 嵌入模型。
</Card>
</CardGroup>

### 工具和工具包 {#tools-and-toolkits}

<CardGroup cols={2}>
<Card title="WatsonxToolkit" href="/oss/integrations/tools/ibm_watsonx" cta="快速入门" icon="tools" arrow>
IBM watsonx.ai 工具包。
</Card>
<Card title="WatsonxSQLDatabaseToolkit" href="/oss/integrations/tools/ibm_watsonx_sql" cta="快速入门" icon="tools" arrow>
IBM watsonx.ai SQL 数据库工具包。
</Card>
</CardGroup>

### 检索器 {#retrievers}

<CardGroup cols={2}>
<Card title="WatsonxRerank" href="/oss/integrations/retrievers/ibm_watsonx_ranker" cta="快速入门" icon="download" arrow>
IBM watsonx.ai 文档检索器。
</Card>
</CardGroup>

## DB2 {#db2}

IBM DB2 关系数据库自 v12.1.2 起提供向量存储和向量搜索功能。
安装 `langchain-db2` 软件包后，
LangChain 用户即可使用 DB2 向量存储和向量搜索功能。


> [!NOTE]
>
> `langchain-db2` 是独立的软件包，仅用于向量存储，可在不安装 `langchain-ibm` 的情况下运行。



### 向量存储 {#vector-stores}

<CardGroup cols={2}>
<Card title="DB2VS" href="https://github.com/langchain-ai/langchain-ibm/tree/main/libs/langchain-db2" cta="快速入门" icon="database" arrow>
IBM DB2 向量存储和向量搜索。
</Card>
</CardGroup>
