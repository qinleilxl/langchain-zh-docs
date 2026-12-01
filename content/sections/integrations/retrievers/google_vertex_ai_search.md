---
title: "Gemini Enterprise Agent Platform search integration"
titleZh: "Google Vertex AI 搜索检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/google_vertex_ai_search"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 Gemini Enterprise Agent Platform 搜索检索器。"
integration:
  name: VertexAISearchRetriever
  pypi: langchain-google-community
  self_host: false
  cloud_offering: true
  package_md: '[`langchain-google-community`](https://reference.langchain.com/python/langchain-google-community/vertex_ai_search/VertexAISearchRetriever)'
---

# Google Vertex AI 搜索检索器集成

> [Gemini Enterprise Agent Platform 上的 Agent Search](https://cloud.google.com/enterprise-search)（旧称 `Generative AI App Builder` 上的 `Enterprise Search`）是 `Google Cloud` 的机器学习平台 [Gemini Enterprise Agent Platform](https://cloud.google.com/products/gemini-enterprise-agent-platform) 的一部分。
>
> `Agent Search on Gemini Enterprise Agent Platform` 能让组织快速为客户和员工构建生成式 AI 搜索引擎。它以多种 `Google Search` 技术为基础，其中包括语义搜索。语义搜索用自然语言处理和机器学习推断内容中各部分的关系及用户输入的查询意图，相较传统关键词搜索能提供更相关的结果。Agent Search 还利用 Google 对用户搜索行为的理解，结合内容相关性对结果排序。

> 可以在 `Google Cloud Console` 使用 `Agent Search on Gemini Enterprise Agent Platform`，也可以通过 API 将它接入企业工作流程。

本笔记本演示如何配置 `Agent Search on Gemini Enterprise Agent Platform` 并使用其[检索器](/oss/deepagents/retrieval)。该检索器封装了 [Python 客户端库](https://cloud.google.com/generative-ai-app-builder/docs/libraries#client-libraries-install-python)，通过该库访问 [Search Service API](https://cloud.google.com/python/docs/reference/discoveryengine/latest/google.cloud.discoveryengine_v1beta.services.search_service)。

有关 `VertexAISearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-community/vertex_ai_search/VertexAISearchRetriever)。

## 准备工作 {#setup}

### 安装 {#installation}

要使用 Gemini Enterprise Agent Platform 的 Agent Search 检索器，需要安装 `langchain-google-community` 和 `google-cloud-discoveryengine`。

```python
pip install -qU langchain-google-community google-cloud-discoveryengine
```

### 配置 Google Cloud 与 Agent Search 的访问权限 {#configure-access-to-google-cloud-and-agent-search}

自 2023 年 8 月起，Gemini Enterprise Agent Platform 上的 Agent Search 已正式发布，无需加入访问许可名单。

使用检索器之前，请完成以下步骤：

#### 创建搜索引擎并向非结构化数据存储导入数据 {#create-a-search-engine-and-populate-an-unstructured-data-store}

- 按照 [Gemini Enterprise Agent Platform 上的 Agent Search 入门指南](https://cloud.google.com/generative-ai-app-builder/docs/try-enterprise-search)配置 Google Cloud 项目和 Agent Search。
- [通过 Google Cloud 控制台创建非结构化数据存储](https://cloud.google.com/generative-ai-app-builder/docs/create-engine-es#unstructured-data)。
  - 使用 Cloud Storage 文件夹 `gs://cloud-samples-data/gen-app-builder/search/alphabet-investor-pdfs` 中的示例 PDF 文档填充数据存储。
  - 务必选择 `Cloud Storage (without metadata)`（不含元数据）选项。

#### 设置访问 Agent Search API 所需的凭据 {#set-credentials-to-access-the-agent-search-api}

Agent Search 检索器使用的 [Gemini Enterprise Agent Platform 客户端库](https://cloud.google.com/generative-ai-app-builder/docs/libraries)为通过编程方式向 Google Cloud 验证身份提供高层语言支持。
客户端库支持[应用默认凭据（ADC）](https://cloud.google.com/docs/authentication/application-default-credentials)。它会在预先定义的一组位置查找凭据，并使用这些凭据验证 API 请求。
借助 ADC，可以在本地开发、生产等环境中让应用取得凭据，无需修改应用代码。

如果在 [Google Colab](https://colab.google) 中运行，请使用 `google.colab.google.auth` 认证；否则，请使用任一[受支持的方法](https://cloud.google.com/docs/authentication/application-default-credentials)，确保应用默认凭据已正确配置。

```python
import sys

if "google.colab" in sys.modules:
    from google.colab import auth as google_auth

    google_auth.authenticate_user()
```

### 配置并使用 Agent Search 检索器 {#configure-and-use-the-agent-search-retriever}

Gemini Enterprise Agent Platform 的 Agent Search 检索器由 `langchain_google_community.VertexAISearchRetriever` 类实现。`get_relevant_documents` 方法返回由 `langchain.schema.Document` 组成的列表，每个文档的 `page_content` 字段填入其文档内容。
根据 Gemini Enterprise Agent Platform 的 Agent Search 所用的数据类型（网站、结构化或非结构化），`page_content` 的填充方式如下：

- **启用高级索引的网站：**与查询匹配的 `extractive answer`（抽取式答案）。`metadata` 字段包含提取片段或答案所用文档的元数据（如有）。
- **非结构化数据源：**与查询匹配的 `extractive segment`（抽取式片段）或 `extractive answer`（抽取式答案）。`metadata` 字段包含提取片段或答案所用文档的元数据（如有）。
- **结构化数据源：**JSON 字符串，包含结构化数据源返回的所有字段。`metadata` 字段包含该文档的元数据（如有）。

#### 抽取式答案与抽取式片段 {#extractive-answers--extractive-segments}

抽取式答案是随每条搜索结果返回的原文，直接从源文档抽取。它通常显示在网页顶部附近，为用户提供与查询语境相关的简短回答。网站搜索和非结构化搜索均支持抽取式答案。

抽取式片段也是随每条搜索结果返回的原文，通常比抽取式答案更长。可以将其作为查询的答案展示，或用于后处理任务，也可以作为大语言模型生成答案或新文本的输入。非结构化搜索支持抽取式片段。

有关抽取式片段和抽取式答案的更多信息，请参阅[产品文档](https://cloud.google.com/generative-ai-app-builder/docs/snippets)。

**注意：**使用抽取式片段需要启用[企业版](https://cloud.google.com/generative-ai-app-builder/docs/about-advanced-features#enterprise-features)功能。

实例化检索器时，可通过多个参数控制要访问哪个数据存储、如何处理自然语言查询，以及怎样配置抽取式答案和片段。

#### 必填参数 {#the-mandatory-parameters-are}

- `project_id`：你的 Google Cloud 项目 ID。
- `location_id`：数据存储的位置。
  - `global`（默认）
  - `us`
  - `eu`

还需指定以下其中一项：

- `search_engine_id`：要使用的搜索应用 ID。（混合搜索必填。）
- `data_store_id`：要使用的数据存储 ID。

可以在检索器构造函数中显式提供 `project_id`、`search_engine_id` 和 `data_store_id`，也可以分别设置环境变量 `PROJECT_ID`、`SEARCH_ENGINE_ID` 和 `DATA_STORE_ID`。

还可以设置以下可选参数：

- `max_documents`：用于提供抽取式片段或答案的文档数上限。
- `get_extractive_answers`：默认情况下，检索器配置为返回抽取式片段。
  - 将此字段设为 `True` 可返回抽取式答案。仅当 `engine_data_type` 设为 `0`（非结构化）时使用。
- `max_extractive_answer_count`：每条搜索结果返回的抽取式答案数上限。
  - 最多返回 5 个答案。仅当 `engine_data_type` 设为 `0`（非结构化）时使用。
- `max_extractive_segment_count`：每条搜索结果返回的抽取式片段数上限。
  - 目前会返回一个片段。仅当 `engine_data_type` 设为 `0`（非结构化）时使用。
- `filter`：基于数据存储中文档元数据筛选搜索结果的表达式。
- `query_expansion_condition`：指定在何种条件下进行查询扩展。
  - `0`：未指定查询扩展条件。服务器会默认停用查询扩展。
  - `1`：停用查询扩展。即使 SearchResponse.total_size 为零，也只使用原始查询。
  - `2`：由 Search API 自动扩展查询。
- `engine_data_type`：定义 Gemini Enterprise Agent Platform 上 Agent Search 使用的数据类型。
  - `0`：非结构化数据。
  - `1`：结构化数据。
  - `2`：网站数据。
  - `3`：[混合搜索](https://cloud.google.com/generative-ai-app-builder/docs/create-data-store-es#multi-data-stores)。

### 从 `GoogleCloudEnterpriseSearchRetriever` 迁移 {#migration-guide-for-googlecloudenterprisesearchretriever}

在旧版本中，该检索器名为 `GoogleCloudEnterpriseSearchRetriever`。

要迁移到新版检索器，请进行以下更改：

- 将导入语句从 `from langchain.retrievers import GoogleCloudEnterpriseSearchRetriever` 改为 `from langchain_google_community import VertexAISearchRetriever`。
- 将所有类引用从 `GoogleCloudEnterpriseSearchRetriever` 改为 `VertexAISearchRetriever`。

**注意：**如果希望在使用检索器时自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

### 配置并使用检索器从**非结构化**数据返回抽取式片段 {#configure-and-use-the-retriever-for-unstructured-data-with-extractive-segments}

```python
from langchain_google_community import (
    VertexAIMultiTurnSearchRetriever,
    VertexAISearchRetriever,
)

PROJECT_ID = "<YOUR PROJECT ID>"  # Set to your Project ID
LOCATION_ID = "<YOUR LOCATION>"  # Set to your data store location
SEARCH_ENGINE_ID = "<YOUR SEARCH APP ID>"  # Set to your search app ID
DATA_STORE_ID = "<YOUR DATA STORE ID>"  # Set to your data store ID
```

```python
retriever = VertexAISearchRetriever(
    project_id=PROJECT_ID,
    location_id=LOCATION_ID,
    data_store_id=DATA_STORE_ID,
    max_documents=3,
)
```

```python
query = "What are Alphabet's Other Bets?"

result = retriever.invoke(query)
for doc in result:
    print(doc)
```

### 配置并使用检索器从**非结构化**数据返回抽取式答案 {#configure-and-use-the-retriever-for-unstructured-data-with-extractive-answers}

```python
retriever = VertexAISearchRetriever(
    project_id=PROJECT_ID,
    location_id=LOCATION_ID,
    data_store_id=DATA_STORE_ID,
    max_documents=3,
    max_extractive_answer_count=3,
    get_extractive_answers=True,
)

result = retriever.invoke(query)
for doc in result:
    print(doc)
```

### 为**结构化**数据配置和使用检索器 {#configure-and-use-the-retriever-for-structured-data}

```python
retriever = VertexAISearchRetriever(
    project_id=PROJECT_ID,
    location_id=LOCATION_ID,
    data_store_id=DATA_STORE_ID,
    max_documents=3,
    engine_data_type=1,
)

result = retriever.invoke(query)
for doc in result:
    print(doc)
```

### 为启用高级网站索引的**网站**数据配置和使用检索器 {#configure-and-use-the-retriever-for-website-data-with-advanced-website-indexing}

```python
retriever = VertexAISearchRetriever(
    project_id=PROJECT_ID,
    location_id=LOCATION_ID,
    data_store_id=DATA_STORE_ID,
    max_documents=3,
    max_extractive_answer_count=3,
    get_extractive_answers=True,
    engine_data_type=2,
)

result = retriever.invoke(query)
for doc in result:
    print(doc)
```

### 为**混合**数据配置和使用检索器 {#configure-and-use-the-retriever-for-blended-data}

```python
retriever = VertexAISearchRetriever(
    project_id=PROJECT_ID,
    location_id=LOCATION_ID,
    search_engine_id=SEARCH_ENGINE_ID,
    max_documents=3,
    engine_data_type=3,
)

result = retriever.invoke(query)
for doc in result:
    print(doc)
```

### 配置并使用检索器进行多轮搜索 {#configure-and-use-the-retriever-for-multi-turn-search}

[支持后续追问的搜索](https://cloud.google.com/generative-ai-app-builder/docs/multi-turn-search)基于生成式 AI 模型，与普通的非结构化数据搜索不同。

```python
retriever = VertexAIMultiTurnSearchRetriever(
    project_id=PROJECT_ID, location_id=LOCATION_ID, data_store_id=DATA_STORE_ID
)

result = retriever.invoke(query)
for doc in result:
    print(doc)
```

## 使用方法 {#usage}

在上面的示例中，我们用 `invoke` 发出单次查询。

---

## API 参考 {#api-reference}

有关 `VertexAISearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-google-community/vertex_ai_search/VertexAISearchRetriever)。
