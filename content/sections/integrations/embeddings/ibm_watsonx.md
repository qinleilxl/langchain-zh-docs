---
title: "WatsonxEmbeddings integration"
titleZh: "WatsonxEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/ibm_watsonx"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 WatsonxEmbeddings 嵌入模型。"
integration:
  name: WatsonxEmbeddings
  pypi: langchain-ibm
---

# WatsonxEmbeddings 集成

> `WatsonxEmbeddings` 封装了 IBM [watsonx.ai](https://www.ibm.com/products/watsonx-ai) 的基础模型。

此示例演示如何通过 LangChain 调用 `watsonx.ai` 模型。

## 配置 {#setup}

要访问 IBM watsonx.ai 模型，请创建 IBM watsonx.ai 账号、获取 API 密钥，并安装 `langchain-ibm` 集成包。

### 凭据 {#credentials}

下面的单元格设置使用 watsonx 嵌入模型所需的 WML 凭据。

**需要操作：**提供 IBM Cloud 用户 API 密钥。详情见 [IBM Cloud 文档](https://cloud.ibm.com/docs/account?topic=account-userapikey&interface=ui)。

```python
import os
from getpass import getpass

watsonx_api_key = getpass()
os.environ["WATSONX_APIKEY"] = watsonx_api_key
```

还可以通过环境变量传入其他密钥。

```python
import os

os.environ["WATSONX_URL"] = "your service instance url"
os.environ["WATSONX_TOKEN"] = "your token for accessing the CLOUD or CPD cluster"
os.environ["WATSONX_PASSWORD"] = "your password for accessing the CPD cluster"
os.environ["WATSONX_USERNAME"] = "your username for accessing the CPD cluster"
os.environ["WATSONX_INSTANCE_ID"] = "your instance_id for accessing the CPD cluster"
```

### 安装 {#installation}

LangChain 的 IBM 集成由 `langchain-ibm` 包提供：

```python
!pip install -qU langchain-ibm
```

## 实例化 {#instantiation}

不同模型可能需要调整 `parameters`。

```python
from ibm_watsonx_ai.metanames import EmbedTextParamsMetaNames

embed_params = {
    EmbedTextParamsMetaNames.TRUNCATE_INPUT_TOKENS: 3,
    EmbedTextParamsMetaNames.RETURN_OPTIONS: {"input_text": True},
}
```

使用前面设置的参数初始化 `WatsonxEmbeddings` 类。

**注意**：

- 要让 API 调用在相应的项目或空间中执行，必须提供 `project_id` 或 `space_id`。详情见 [watsonx.ai 项目文档](https://www.ibm.com/docs/en/watsonx-as-a-service?topic=projects)。
- 请根据服务实例所在区域，选择相应的[区域身份验证 URL](https://ibm.github.io/watsonx-ai-python-sdk/setup_cloud.html#authentication)。

本例使用 `project_id` 和达拉斯区域的 URL。

还需指定用于推理的 `model_id`。

```python
from langchain_ibm import WatsonxEmbeddings

watsonx_embedding = WatsonxEmbeddings(
    model_id="ibm/granite-embedding-107m-multilingual",
    url="https://us-south.ml.cloud.ibm.com",
    project_id="PASTE YOUR PROJECT_ID HERE",
    params=embed_params,
)
```

也可以使用 Cloud Pak for Data 凭据。详情见 [Cloud Pak for Data 配置文档](https://ibm.github.io/watsonx-ai-python-sdk/setup_cpd.html)。

```python
watsonx_embedding = WatsonxEmbeddings(
    model_id="ibm/granite-embedding-107m-multilingual",
    url="PASTE YOUR URL HERE",
    username="PASTE YOUR USERNAME HERE",
    password="PASTE YOUR PASSWORD HERE",
    instance_id="openshift",
    version="4.8",
    project_id="PASTE YOUR PROJECT_ID HERE",
    params=embed_params,
)
```

如果有特定需求，可以将 IBM 的 [`APIClient`](https://ibm.github.io/watsonx-ai-python-sdk/base.html#apiclient) 对象传给 `WatsonxEmbeddings` 类。

```python
from ibm_watsonx_ai import APIClient

api_client = APIClient(...)

watsonx_embedding = WatsonxEmbeddings(
    model_id="ibm/granite-embedding-107m-multilingual",
    watsonx_client=api_client,
)
```

## 索引与检索 {#indexing-and-retrieval}

检索增强生成（RAG）流程通常使用嵌入模型为数据建立索引，也用它生成后续检索所用的查询向量。详细步骤见 [RAG 教程](/oss/deepagents/rag)。

下面使用前面初始化的 `embeddings` 对象建立索引并执行检索。本例会把一份示例文档存入 `InMemoryVectorStore`，再从中检索这份文档。

```python
# Create a vector store with a sample text
from langchain_core.vectorstores import InMemoryVectorStore

text = "LangChain is the framework for building context-aware reasoning applications"

vectorstore = InMemoryVectorStore.from_texts(
    [text],
    embedding=watsonx_embedding,
)

# Use the vectorstore as a retriever
retriever = vectorstore.as_retriever()

# Retrieve the most similar text
retrieved_documents = retriever.invoke("What is LangChain?")

# show the retrieved document's content
retrieved_documents[0].page_content
```

```text
'LangChain is the framework for building context-aware reasoning applications'
```

## 直接使用 {#direct-usage}

向量存储和检索器在底层分别调用 `embeddings.embed_documents(...)` 和 `embeddings.embed_query(...)`，为 `from_texts` 写入的文本和检索时传给 `invoke` 的查询生成嵌入。

也可以根据需要直接调用这些方法来获取嵌入。

### 嵌入单条文本 {#embed-single-texts}

使用 `embed_query` 为单条文本或单份文档生成嵌入：

```python
text = "This is a test document."

query_result = watsonx_embedding.embed_query(text)
query_result[:5]
```

```text
[0.009447193, -0.024981951, -0.026013248, -0.040483937, -0.05780445]
```

### 嵌入多条文本 {#embed-multiple-texts}

使用 `embed_documents` 为多条文本生成嵌入：

```python
texts = ["This is a content of the document", "This is another document"]

doc_result = watsonx_embedding.embed_documents(texts)
doc_result[0][:5]
```

```text
[0.009447167, -0.024981938, -0.02601326, -0.04048393, -0.05780444]
```

---

## API 参考 {#api-reference}

有关 `WatsonxEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://reference.langchain.com/python/langchain-ibm/WatsonxEmbeddings)。
