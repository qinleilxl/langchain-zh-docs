---
title: "Google integrations"
titleZh: "Google 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/google"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google。"
---

# Google 集成

本页介绍 LangChain 与 [Google Gemini](https://ai.google.dev/gemini-api/docs)、[Google Cloud](https://cloud.google.com/) 和其他 Google 产品（如 Google 地图、YouTube [等](#other-google-products)）的全部集成。


> [!NOTE]
>
> **统一 SDK 与软件包整合**
>
> 从 `langchain-google-genai` 4.0.0 起，该包使用统一的 [`google-genai`](https://googleapis.github.io/python-genai/) SDK，并**同时支持 Gemini Developer API 和 Gemini Enterprise Agent Platform** 两种后端。
>
> `langchain-google-vertexai` 仍支持 Gemini Enterprise Agent Platform 专有功能，例如 Model Garden、向量搜索及评估服务。
>
> 查看[完整公告和迁移指南](https://github.com/langchain-ai/langchain-google/discussions/1422)。


不确定该用哪个包？

<details>
<summary>Google 生成人工智能 (Gemini API & Gemini Enterprise Agent Platform)</summary>

可通过 **[Gemini Developer API](https://ai.google.dev/)** 或 **[Gemini Enterprise Agent Platform](https://cloud.google.com/products/gemini-enterprise-agent-platform)** 访问 Google Gemini 模型。系统会根据配置自动选择后端。

- **Gemini Developer API**：使用 API 密钥即可快速设置，适合独立开发者和快速制作原型。
- **Gemini Enterprise Agent Platform**：与 Google Cloud 集成的企业级功能，需要 GCP 项目。

对话模型、决策模型、LLM 和嵌入模型请使用 `langchain-google-genai` 包。

[查看相关集成。](#google-generative-ai)


</details>


<details>
<summary>Google Cloud（Gemini Enterprise Agent Platform 服务）</summary>

使用 Gemini 模型之外的 Gemini Enterprise Agent Platform 专有服务：Model Garden（Llama、Mistral、Anthropic）、评估服务与专用视觉模型。

平台服务使用 `langchain-google-vertexai` 包。数据库和存储等其他云服务使用相应专用包，例如 `langchain-google-community` 或 `langchain-google-cloud-sql-pg`。

[查看相关集成。](#google-cloud)


</details>



关于两者的具体差异，参阅 Google 的[从 Gemini API 迁移到 Gemini Enterprise Agent Platform 指南](https://ai.google.dev/gemini-api/docs/migrate-to-cloud)。

---

## Google Generative AI {#google-generative-ai}

使用统一的 `langchain-google-genai` 包，即可通过 [Gemini Developer API](https://ai.google.dev/gemini-api/docs) 或 [Gemini Enterprise Agent Platform](https://cloud.google.com/products/gemini-enterprise-agent-platform) 访问 Google Gemini 模型。

### 对话模型 {#chat-models}

<CardGroup cols={1}>
<Card title="ChatGoogleGenerativeAI" href="/oss/integrations/chat/google_generative_ai" cta="快速入门" icon="message" arrow rich>
通过 **Gemini Developer API** 或 **Gemini Enterprise Agent Platform** 访问 Google Gemini 对话模型。
</Card>
</CardGroup>

### 决策模型 {#decision-models}

<CardGroup cols={1}>
<Card title="GoogleGenAIClassifier" href="/oss/integrations/decision_models/google_generative_ai" cta="快速入门" icon="arrows-split" arrow rich>
Gemini Decisions API 返回带类型的答案和概率，用于路由、分类和审核。
</Card>
</CardGroup>

### 大语言模型（LLM） {#llms}

<CardGroup cols={1}>
<Card title="GoogleGenerativeAI" href="/oss/integrations/llms/google_generative_ai" cta="快速入门" icon="cursor-text" arrow rich>
使用旧版 LLM 文本补全接口的 Gemini 模型。
</Card>
</CardGroup>

### 嵌入模型 {#embedding-models}

<CardGroup cols={1}>
<Card title="GoogleGenerativeAIEmbeddings" href="/oss/integrations/embeddings/google_generative_ai" cta="快速入门" icon="stack-2" arrow rich>
通过 **Gemini Developer API** 或 **Gemini Enterprise Agent Platform** 访问 Gemini 嵌入模型。
</Card>
</CardGroup>

---

## Google Cloud {#google-cloud}

使用 Gemini Enterprise Agent Platform 专有服务，包括 Model Garden（Llama、Mistral、Anthropic）、向量搜索、评估服务和专用视觉模型。


> [!NOTE]
>
> **使用 Gemini 模型时**，请选用 `langchain-google-genai` 中的 [`ChatGoogleGenerativeAI`](/oss/integrations/chat/google_generative_ai)。下列类主要用于统一 SDK 尚未提供的 **Gemini Enterprise Agent Platform 服务**。


### 对话模型 {#chat-models}

<CardGroup cols={2}>
<Card title="ChatAnthropicVertex" icon="messages" href="/oss/integrations/chat/google_anthropic_vertex" cta="快速入门" arrow rich>
Gemini Enterprise Agent Platform Model Garden 上的 Anthropic 模型。
</Card>
</CardGroup>

<details>
<summary>ChatVertexAI（已弃用）</summary>

**已弃用**：Gemini 模型请改用 [`ChatGoogleGenerativeAI`](/oss/integrations/chat/google_generative_ai)。

```python wrap
from langchain_google_vertexai import ChatVertexAI
```


</details>


<details>
<summary>VertexModelGardenLlama</summary>

Gemini Enterprise Agent Platform Model Garden 上的 Llama。

```python wrap
from langchain_google_vertexai.model_garden_maas.llama import VertexModelGardenLlama
```


</details>


<details>
<summary>VertexModelGardenMistral</summary>

Gemini Enterprise Agent Platform Model Garden 上的 Mistral。

```python wrap
from langchain_google_vertexai.model_garden_maas.mistral import VertexModelGardenMistral
```


</details>


<details>
<summary>GemmaChatLocalHF</summary>

从 Hugging Face 加载到本地的 Gemma 模型。

```python wrap
from langchain_google_vertexai.gemma import GemmaChatLocalHF
```


</details>


<details>
<summary>GemmaChatLocalKaggle</summary>

从 Kaggle 加载到本地的 Gemma 模型。

```python wrap
from langchain_google_vertexai.gemma import GemmaChatLocalKaggle
```


</details>


<details>
<summary>GemmaChatVertexAIModelGarden</summary>

Gemini Enterprise Agent Platform Model Garden 上的 Gemma。

```python wrap
from langchain_google_vertexai.gemma import GemmaChatVertexAIModelGarden
```


</details>


<details>
<summary>VertexAIImageCaptioningChat</summary>

通过对话接口提供的图像描述模型。

```python wrap
from langchain_google_vertexai.vision_models import VertexAIImageCaptioningChat
```


</details>


<details>
<summary>VertexAIImageEditorChat</summary>

按提示词编辑图像。目前只支持不带遮罩的编辑。

```python wrap
from langchain_google_vertexai.vision_models import VertexAIImageEditorChat
```


</details>


<details>
<summary>VertexAIImageGeneratorChat</summary>

根据提示词生成图像。

```python wrap
from langchain_google_vertexai.vision_models import VertexAIImageGeneratorChat
```


</details>


<details>
<summary>VertexAIVisualQnAChat</summary>

通过对话接口提供的视觉问答模型。

```python wrap
from langchain_google_vertexai.vision_models import VertexAIVisualQnAChat
```


</details>



### 大语言模型（LLM） {#llms}

旧版 LLM 接口，输入和输出都为字符串。

<CardGroup cols={1}>
<Card title="VertexAIModelGarden" icon="cursor-text" href="/oss/integrations/llms/google_vertex_ai#vertex-model-garden" cta="快速入门" arrow rich>
通过 Gemini Enterprise Agent Platform Model Garden 使用数百种开源模型。
</Card>
</CardGroup>

<details>
<summary>VertexAI（已弃用）</summary>

**已弃用**：Gemini 模型请改用 [`GoogleGenerativeAI`](/oss/integrations/llms/google_generative_ai)。

```python wrap
from langchain_google_vertexai import VertexAI
```


</details>


<details>
<summary>Gemma 本地人 Hugging Face</summary>

从 Hugging Face 加载到本地的 Gemma 模型。

```python wrap
from langchain_google_vertexai.gemma import GemmaLocalHF
```


</details>


<details>
<summary>Gemma 本地人</summary>

从 Kaggle 加载到本地的 Gemma 模型。

```python wrap
from langchain_google_vertexai.gemma import GemmaLocalKaggle
```


</details>


<details>
<summary>Gemini Enterprise Agent Platform Model Garden 上的 Gemma。</summary>

```python wrap
from langchain_google_vertexai.gemma import GemmaVertexAIModelGarden
```


</details>


<details>
<summary>Gemini Enterprise Agent Platform 图片说明</summary>

通过 LLM 接口提供的图像描述模型。

```python wrap
from langchain_google_vertexai.vision_models import VertexAIImageCaptioning
```


</details>



### 嵌入模型 {#embedding-models}

<details>
<summary>VertexAIEmbeddings（已弃用）</summary>

**已弃用**：请改用 [`GoogleGenerativeAIEmbeddings`](/oss/integrations/embeddings/google_generative_ai)。

```python wrap
from langchain_google_vertexai import VertexAIEmbeddings
```


</details>



### 文档加载器 {#document-loaders}

<CardGroup cols={2}>
<Card title="AlloyDB 为 PostgreSQL" href="/oss/integrations/document_loaders/google_alloydb" cta="快速入门" arrow rich>
Google Cloud 上与 PostgreSQL 兼容的数据库。
</Card>
<Card title="BigQuery" href="/oss/integrations/document_loaders/google_bigquery" cta="快速入门" arrow rich>
无服务器数据仓库。
</Card>
<Card title="Bigtable" href="/oss/integrations/document_loaders/google_bigtable" cta="快速入门" arrow rich>
存储结构化和半结构化数据的键值及宽列存储。
</Card>
<Card title="SQL 云MySQL" href="/oss/integrations/document_loaders/google_cloud_sql_mysql" cta="快速入门" arrow rich>
托管 MySQL 数据库。
</Card>
<Card title="SQL 云SQL Server" href="/oss/integrations/document_loaders/google_cloud_sql_mssql" cta="快速入门" arrow rich>
托管 SQL Server 数据库。
</Card>
<Card title="SQL 云PostgreSQL" href="https://cloud.google.com/sql/docs/postgres" cta="快速入门" arrow rich>
托管 PostgreSQL 数据库。
</Card>
<Card title="Cloud Storage（目录）" href="/oss/integrations/document_loaders/google_cloud_storage_directory" cta="快速入门" arrow rich>
从 GCS 存储桶的目录中加载文档。
</Card>
<Card title="Cloud Storage（文件）" href="/oss/integrations/document_loaders/google_cloud_storage_file" cta="快速入门" arrow rich>
从 GCS 加载单个文档。
</Card>
<Card title="适用于 Oracle 工作负载的 El Carro" href="https://github.com/googleapis/langchain-google-el-carro-python/" cta="快速入门" arrow rich>
借助 El Carro 在 Kubernetes 上运行 Oracle 数据库。
</Card>
<Card title="Firestore (Native Mode)" href="/oss/integrations/document_loaders/google_firestore" cta="快速入门" arrow rich>
NoSQL 文档数据库。
</Card>
<Card title="Firestore (Datastore Mode)" href="/oss/integrations/document_loaders/google_datastore" cta="快速入门" arrow rich>
以 Datastore 模式运行的 Firestore。
</Card>
<Card title="记忆库 Redis" href="/oss/integrations/document_loaders/google_memorystore_redis" cta="快速入门" arrow rich>
托管 Redis 服务。
</Card>
<Card title="Spanner" href="/oss/integrations/document_loaders/google_spanner" cta="快速入门" arrow rich>
全球分布式关系数据库。
</Card>
<Card title="语音转文字" href="/oss/integrations/document_loaders/google_speech_to_text" cta="快速入门" arrow rich>
转录音频文件。
</Card>
</CardGroup>

<details>
<summary>Cloud Vision 加载器</summary>

使用 Google Cloud Vision API 加载数据。

```python
from langchain_google_community.vision import CloudVisionLoader
```


</details>


### 文档转换器 {#document-transformers}

<CardGroup cols={2}>
<Card title="Document AI" href="/oss/integrations/document_transformers/google_docai" cta="快速入门" arrow rich>
从非结构化文档中提取结构化数据。
</Card>
<Card title="Google Translate" href="/oss/integrations/document_transformers/google_translate" cta="快速入门" arrow rich>
通过 Cloud Translation API 翻译文本和 HTML。
</Card>
</CardGroup>

### 向量存储 {#vector-stores}

使用 Google Cloud 数据库和 Gemini Enterprise Agent Platform 的向量搜索功能存储、搜索向量。

<CardGroup cols={2}>
<Card title="AlloyDB 为 PostgreSQL" href="/oss/integrations/vectorstores/google_alloydb" cta="快速入门" arrow rich>
AlloyDB 上与 PostgreSQL 兼容的向量存储。
</Card>
<Card title="BigQuery 向量搜索" href="/oss/integrations/vectorstores/google_bigquery_vector_search" cta="快速入门" arrow rich>
使用向量索引，通过 GoogleSQL 执行语义搜索。
</Card>
<Card title="记忆库 Redis" href="/oss/integrations/vectorstores/google_memorystore_redis" cta="快速入门" arrow rich>
使用 Memorystore for Redis 的向量存储。
</Card>
<Card title="Spanner" href="/oss/integrations/vectorstores/google_spanner" cta="快速入门" arrow rich>
使用 Cloud Spanner 的向量存储。
</Card>
<Card title="Bigtable" href="https://cloud.google.com/bigtable" cta="快速入门" arrow rich>
使用 Cloud Bigtable 的向量存储。
</Card>
<Card title="Firestore (Native Mode)" href="/oss/integrations/vectorstores/google_firestore" cta="快速入门" arrow rich>
使用 Firestore 的向量存储。
</Card>
<Card title="SQL 云MySQL" href="/oss/integrations/vectorstores/google_cloud_sql_mysql" cta="快速入门" arrow rich>
使用 Cloud SQL for MySQL 的向量存储。
</Card>
<Card title="SQL 云PostgreSQL" href="/oss/integrations/vectorstores/google_cloud_sql_pg" cta="快速入门" arrow rich>
使用 Cloud SQL for PostgreSQL 的向量存储。
</Card>
<Card title="向量搜索 Gemini Enterprise Agent Platform" href="/oss/integrations/vectorstores/google_vertex_ai_vector_search" cta="快速入门" arrow rich>
原名 Vertex AI Matching Engine，提供低延迟的向量数据库。这类数据库通常称为向量相似度匹配服务或近似最近邻（ANN）服务。
</Card>
<Card title="向量搜索 Gemini Enterprise Agent Platform + 数据存储" href="/oss/integrations/vectorstores/google_vertex_ai_vector_search#optional--you-can-also-create-vector-and-store-chunks-in-a-datastore" cta="快速入门" arrow rich>
执行向量搜索，同时用 Datastore 存储文档。
</Card>
</CardGroup>

### 检索器 {#retrievers}

<CardGroup cols={2}>
<Card title="代理搜索 Gemini Enterprise Agent Platform" icon="search" href="/oss/integrations/retrievers/google_vertex_ai_search" cta="快速入门" arrow rich>
通过 Gemini Enterprise Agent Platform 上的 Agent Search 使用生成式 AI 搜索。
</Card>
<Card title="Document AI Warehouse" icon="building-warehouse" href="https://cloud.google.com/document-ai-warehouse" cta="快速入门" arrow rich>
使用 Document AI Warehouse 搜索、存储和管理文档。
</Card>
</CardGroup>

```python Other retrievers
from langchain_google_community import VertexAIMultiTurnSearchRetriever
from langchain_google_community import VertexAISearchRetriever
from langchain_google_community import VertexAISearchSummaryTool
```

### 工具 {#tools}

将智能体与多种 Google Cloud 服务集成。

<CardGroup cols={2}>
<Card title="文字转语音" icon="volume" href="/oss/integrations/tools/google_cloud_texttospeech" cta="快速入门" arrow rich>
从 100 多种声音中选择，合成自然的语音。
</Card>
</CardGroup>

### 回调 {#callbacks}

跟踪 LLM 和对话模型的使用量。

<details>
<summary>Gemini Enterprise Agent Platform 回调处理程序</summary>

跟踪 `VertexAI` 的使用情况。

```python wrap
from langchain_google_vertexai.callbacks import VertexAICallbackHandler
```


</details>


<details>
<summary>Google BigQuery</summary>

更多详情请参阅[文档](/oss/integrations/callbacks/google_bigquery)。

```python wrap
from langchain_google_community.callbacks.bigquery_callback import BigQueryCallbackHandler
```


</details>



### 评估器 {#evaluators}

使用 Gemini Enterprise Agent Platform 评估模型输出。

<details>
<summary>VertexPairWiseStringEvaluator</summary>

使用 Gemini Enterprise Agent Platform 模型进行成对比较评估。

```python wrap
from langchain_google_vertexai.evaluators.evaluation import VertexPairWiseStringEvaluator
```


</details>


<details>
<summary>VertexStringEvaluator</summary>

使用 Gemini Enterprise Agent Platform 模型评估单个预测。

```python wrap
from langchain_google_vertexai.evaluators.evaluation import VertexStringEvaluator
```


</details>



---

## 其他 Google 产品 {#other-google-products}

这里是核心云平台之外的其他 Google 服务集成。

### 文档加载器 {#document-loaders}

<CardGroup cols={1}>
<Card title="Google Drive" href="/oss/integrations/document_loaders/google_drive" cta="快速入门" arrow rich>
从 Google Drive 加载文件，目前支持 Google Docs。
</Card>
</CardGroup>

### 检索器 {#retrievers}

<CardGroup cols={1}>
<Card title="Google Drive" href="/oss/integrations/retrievers/google_drive" cta="快速入门" arrow rich>
从 Google Drive 检索文档。
</Card>
</CardGroup>

### 工具 {#tools}

<CardGroup cols={2}>
<Card title="Google 搜索" href="/oss/integrations/tools/google_search" cta="快速入门" arrow rich>
通过 Google Custom Search Engine（CSE）搜索网页。
</Card>
<Card title="Google Drive" href="/oss/integrations/tools/google_drive" cta="快速入门" arrow rich>
与 Google Drive 交互。
</Card>
</CardGroup>

### MCP {#mcp}

<CardGroup cols={1}>
<Card title="MCP Toolbox" href="/oss/integrations/tools/mcp_toolbox" cta="快速入门" arrow rich>
连接 Cloud SQL、AlloyDB 等数据库。
</Card>
</CardGroup>

### 工具包 {#toolkits}

<CardGroup cols={2}>
<Card title="Gmail" icon="mail" href="/oss/integrations/tools/google_gmail" cta="快速入门" arrow rich>
通过 Gmail API 创建、搜索和发送邮件。
</Card>
</CardGroup>

---

## 第三方集成 {#3rd-party-integrations}

通过非官方第三方 API 访问 Google 服务。

### 搜索 {#search}

<CardGroup cols={2}>
<Card title="cloro" icon="search" href="https://cloro.dev/docs" cta="快速入门" arrow rich>
获取支持 AI Overview 的 Google 搜索结果。
</Card>
</CardGroup>
