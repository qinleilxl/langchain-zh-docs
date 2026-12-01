---
title: "OCI Generative AI Integration for LangChain"
titleZh: "LangChain 与 OCI Generative AI 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/oci_generative_ai"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OCI Generative AI 嵌入模型。"
integration:
  name: OCIGenAIEmbeddings
  pypi: langchain-oci
---

# LangChain 与 OCI Generative AI 嵌入集成

本页介绍如何使用 OCI Generative AI [嵌入模型](/oss/integrations/embeddings)。Oracle Cloud Infrastructure（OCI）Generative AI 提供先进的文本与图像嵌入模型，可用于语义搜索、RAG、聚类和跨模态应用。

详细说明见 [OCI Generative AI 文档](https://docs.oracle.com/en-us/iaas/Content/generative-ai/home.htm)和 [API 参考](https://docs.oracle.com/en-us/iaas/api/#/en/generative-ai/20231130/)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | 可按参数缓存 | 异步 | 下载量 | 版本 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| [`OCIGenAIEmbeddings`](https://github.com/oracle/langchain-oracle/tree/main/libs/oci) | [`langchain-oci`](https://pypi.org/project/langchain-oci/) | 测试版 | ✅ | ✅ | ![PyPI 下载量](https://img.shields.io/pypi/dm/langchain-oci?style=flat-square&label=%20) | ![PyPI 版本](https://img.shields.io/pypi/v/langchain-oci?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| 文本嵌入 | 图像嵌入 | 多模态 | 批量操作 | 异步 |
| :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ✅ | ✅ | ✅ |

## 配置 {#setup}

请选择 pip 或 uv 安装依赖：

```bash pip
pip install -qU langchain-oci oci
```

```bash uv
uv add langchain-oci oci
```

配置身份验证：

```bash
oci setup config
```

## 实例化 {#instantiation}

```python
from langchain_oci import OCIGenAIEmbeddings

embeddings = OCIGenAIEmbeddings(
    model_id="cohere.embed-english-v3.0",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
)
```

## 用法 {#usage}

为技术文档构建语义搜索：

```python
# Index code documentation
docs = [
    "authenticate() validates JWT tokens and returns user object",
    "authorize() checks user permissions for resource access",
    "audit_log() records user actions for compliance tracking"
]
doc_vectors = embeddings.embed_documents(docs)

# Search with natural language query
query = "How do I verify user identity?"
query_vector = embeddings.embed_query(query)

# Find most relevant documentation
import numpy as np
similarities = [
    np.dot(query_vector, doc_vec) /
    (np.linalg.norm(query_vector) * np.linalg.norm(doc_vec))
    for doc_vec in doc_vectors
]
best_match = docs[np.argmax(similarities)]
# Returns: "authenticate() validates JWT tokens..."
```

**使用场景：**代码搜索、文档问答、日志分析、查重。

## 图像嵌入 {#image-embeddings}

使用多模态嵌入，通过文本查询搜索视觉素材：

```python
import numpy as np
from langchain_oci import OCIGenAIEmbeddings

embeddings = OCIGenAIEmbeddings(
    model_id="cohere.embed-v4.0",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
)

# Index architecture diagrams
diagrams = ["microservices.png", "database_schema.png", "network.png"]
image_vectors = embeddings.embed_image_batch(diagrams)

# Search with text query
query_vector = embeddings.embed_query("database relationships")

# Find best match
similarities = [np.dot(query_vector, v) / (np.linalg.norm(query_vector) * np.linalg.norm(v))
                for v in image_vectors]
print(diagrams[np.argmax(similarities)])  # "database_schema.png"
```

**使用场景：**技术图表搜索、素材管理、可视化文档检索。

## 可用模型 {#available-models}

| 模型 | 维度 | 类型 |
|-------|------------|------|
| `cohere.embed-english-v3.0` | 1024 | 仅文本 |
| `cohere.embed-multilingual-v3.0` | 1024 | 仅文本 |
| `cohere.embed-v4.0` | 256-1536 | 文本和图像 |

完整模型列表见 [OCI 模型目录](https://docs.oracle.com/en-us/iaas/Content/generative-ai/pretrained-models.htm)。

## RAG 示例 {#rag-example}

> [!WARNING]
> `langchain-community` 包已不再维护。从 `langchain_community` 导入模块的示例可能已过时或无法运行，请谨慎使用。

```python
from langchain_community.vectorstores import FAISS

# Create vector store
vectorstore = FAISS.from_documents(documents, embeddings)

# Search
results = vectorstore.similarity_search("your query", k=3)
```

## 异步使用 {#async}

在生产环境中可以使用异步操作：

```python
query_vector = await embeddings.aembed_query("What is AI?")
doc_vectors = await embeddings.aembed_documents(["Doc 1", "Doc 2"])
```

## API 参考 {#api-reference}

有关 `OCIGenAIEmbeddings` 的功能和配置选项，请参阅 [API 参考](https://github.com/oracle/langchain-oracle/tree/main/libs/oci)。

## 相关文档 {#related}

- [OCI 提供方概览](/oss/integrations/providers/oci)
- [`ChatOCIGenAI`](/oss/integrations/chat/oci_generative_ai)
- [嵌入指南](/oss/integrations/embeddings)
- [RAG 教程](/oss/deepagents/rag)
