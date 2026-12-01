---
title: "Azure AI Search integration"
titleZh: "Azure AI Search 检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/azure_ai_search"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 Azure AI Search 检索器。"
integration:
  name: AzureAISearchRetriever
  pypi: langchain-azure-ai
  self_host: false
  cloud_offering: true
---

# Azure AI Search 检索器集成

[Azure AI Search](https://learn.microsoft.com/azure/search/search-what-is-azure-search)（旧称 `Azure Cognitive Search`）是 Microsoft 的云搜索服务，为开发者提供基础设施、API 和工具，用于大规模处理向量、关键词和混合查询。

`AzureAISearchRetriever` 根据非结构化查询返回文档。它通过 Azure AI Search 2023-11-01 版稳定 REST API 发出全文 `search` 请求，不会对查询做嵌入，也不会执行向量查询。如需向量检索或混合检索，请使用[向量存储集成](/oss/integrations/vectorstores/azuresearch)中的 `AzureSearch.as_retriever()`。

本指南介绍如何开始使用 Azure AI Search [检索器](/oss/langchain/retrieval)。有关 `AzureAISearchRetriever` 的完整功能和配置，请参阅 [API 参考](https://reference.langchain.com/python/langchain-azure-ai)。

## 准备工作 {#setup}

使用此模块需要：

+ 一个 Azure AI Search 服务。注册 Azure 试用后，可以[免费创建一个服务](https://learn.microsoft.com/azure/search/search-create-service-portal)。免费服务的配额较低，但足够运行本笔记本中的代码。

+ 一个现有索引，且其中有一个可搜索的文本字段与 `content_key` 匹配。[向量存储模块](/oss/integrations/vectorstores/azuresearch)可以创建与此检索器兼容的索引，也可以[通过 Azure AI Search REST API 创建索引](https://learn.microsoft.com/azure/search/search-get-started-vector)。

+ 一个 API 密钥或 Azure AD 令牌。
  + 创建搜索服务时会生成 API 密钥。如果只需要查询索引，可以使用查询 API 密钥；否则请使用管理员 API 密钥。详情见[查找 API 密钥](https://learn.microsoft.com/azure/search/search-security-api-keys?tabs=rest-use%2Cportal-find%2Cportal-query#find-existing-keys)。
  + 可以将 Azure AD 令牌与 Azure 托管标识搭配使用。详情见[使用标识将应用连接到 Azure AI Search](https://learn.microsoft.com/en-us/azure/search/keyless-connections?tabs=python%2Cazure-cli)。

将搜索服务名称、索引名称和 API 密钥设为环境变量，或直接作为参数传给 `AzureAISearchRetriever`。搜索索引提供可检索的内容。

使用 API 密钥

```python
import os

os.environ["AZURE_AI_SEARCH_SERVICE_NAME"] = "<YOUR_SEARCH_SERVICE_NAME>"
os.environ["AZURE_AI_SEARCH_INDEX_NAME"] = "<YOUR_SEARCH_INDEX_NAME>"
os.environ["AZURE_AI_SEARCH_API_KEY"] = "<YOUR_API_KEY>"
```

使用 Azure AD 令牌

```python
import os

os.environ["AZURE_AI_SEARCH_SERVICE_NAME"] = "<YOUR_SEARCH_SERVICE_NAME>"
os.environ["AZURE_AI_SEARCH_INDEX_NAME"] = "<YOUR_SEARCH_INDEX_NAME>"
os.environ["AZURE_AI_SEARCH_AD_TOKEN"] = "<YOUR_AZURE_AD_TOKEN>"
```

如果希望自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](/langsmith/observability) API 密钥：

```python
import getpass

os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

此检索器由 [`langchain-azure-ai`](https://pypi.org/project/langchain-azure-ai/) 包提供。安装该包时也会安装 `langchain-openai`、`azure-search-documents` 和 `azure-identity`：

```bash pip
pip install -qU langchain-azure-ai
```

```bash uv
uv add langchain-azure-ai
```

## 实例化 {#instantiation}

创建 `AzureAISearchRetriever` 时，请指定 `index_name`、`content_key`，并将 `top_k` 设置为要检索的结果数量。如果未设置 `top_k`，请求就不会包含 `$top`，Azure AI Search 会采用默认页面大小。

```python
from langchain_azure_ai.retrievers import AzureAISearchRetriever

retriever = AzureAISearchRetriever(
    content_key="content", top_k=1, index_name="langchain-vector-demo"
)
```

## 使用方法 {#usage}

现在可以从 Azure AI Search 检索文档了。
调用 `invoke` 检索文档。它最多返回 `top_k` 条与查询匹配的文档。

```python
retriever.invoke("here is my unstructured query string")
```

## 示例 {#example}

本节使用内置示例数据演示检索器。如果搜索服务中已有向量索引，可以跳过此步骤。

首先提供端点和密钥。此步骤会创建向量索引，所以需要选择文本嵌入模型，将文本转换为向量。此示例假定你已在 Azure OpenAI 中部署 text-embedding-3-small。由于要创建索引，请务必为搜索服务使用管理员 API 密钥。

```python
import os

from langchain_azure_ai.retrievers import AzureAISearchRetriever
from langchain_azure_ai.vectorstores import AzureSearch
from langchain_openai import AzureOpenAIEmbeddings

os.environ["AZURE_AI_SEARCH_SERVICE_NAME"] = "<YOUR_SEARCH_SERVICE_NAME>"
os.environ["AZURE_AI_SEARCH_INDEX_NAME"] = "langchain-vector-demo"
os.environ["AZURE_AI_SEARCH_API_KEY"] = "<YOUR_SEARCH_SERVICE_ADMIN_API_KEY>"
azure_endpoint: str = "<YOUR_AZURE_OPENAI_ENDPOINT>"
azure_openai_api_key: str = "<YOUR_AZURE_OPENAI_API_KEY>"
azure_openai_api_version: str = "2023-05-15"
azure_deployment: str = "text-embedding-3-small"
```

使用 Azure OpenAI 的嵌入模型将文档转换为嵌入，并存入 Azure AI Search 向量存储。将索引名称设为 `langchain-vector-demo` 后，会新建一个与该索引名称关联的向量存储。

```python
embeddings = AzureOpenAIEmbeddings(
    model=azure_deployment,
    azure_endpoint=azure_endpoint,
    openai_api_key=azure_openai_api_key,
)

vector_store: AzureSearch = AzureSearch(
    embedding_function=embeddings.embed_query,
    azure_search_endpoint=f"https://{os.environ['AZURE_AI_SEARCH_SERVICE_NAME']}.search.windows.net",
    azure_search_key=os.getenv("AZURE_AI_SEARCH_API_KEY"),
    index_name="langchain-vector-demo",
)
```

接下来将数据加载到新的向量存储中。此示例加载 `state_of_the_union.txt` 文件，将文本拆成每块 400 个字符且互不重叠的文本块，再将这些块以嵌入形式添加到向量存储。

```python
from pathlib import Path

from langchain_text_splitters import CharacterTextSplitter

text = Path("state_of_the_union.txt").read_text(encoding="utf-8")
text_splitter = CharacterTextSplitter(chunk_size=400, chunk_overlap=0)
docs = text_splitter.create_documents([text])

vector_store.add_documents(documents=docs)
```

接着创建检索器。上一步已将 `index_name` 设为 `langchain-vector-demo`。如果跳过了向量存储创建步骤，请在参数中填入自己的索引名称。此查询只返回排名第一的结果。

```python
retriever = AzureAISearchRetriever(
    content_key="content", top_k=1, index_name="langchain-vector-demo"
)
```

现在从已上传的文档中检索与查询相关的内容。

```python
retriever.invoke("does the president have a plan for covid-19?")
```

## 在链中使用 {#use-within-a-chain}

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_openai import ChatOpenAI

prompt = ChatPromptTemplate.from_template(
    """Answer the question based only on the context provided.

Context: {context}

Question: {question}"""
)

llm = ChatOpenAI(model="gpt-5.4-mini")


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)
```

```python
chain.invoke("does the president have a plan for covid-19?")
```

## API 参考 {#api-reference}

有关 `AzureAISearchRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-azure-ai)。
