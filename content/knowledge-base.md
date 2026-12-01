---
title: Build a semantic search engine with LangChain
titleZh: 用 LangChain 构建语义搜索引擎
source: https://docs.langchain.com/oss/python/langchain/knowledge-base
status: translated
---

> ## 文档索引
> 完整文档索引见：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可从索引查找上游文档的所有页面。

# 用 LangChain 构建语义搜索引擎

## 概览 {#overview}

使用 LangChain 的[嵌入（embeddings）](https://docs.langchain.com/oss/python/integrations/embeddings.md)和[向量存储（vector stores）](https://docs.langchain.com/oss/python/integrations/vectorstores.md)，为一份 PDF 构建语义搜索引擎。它能找到与查询意思相近的段落；再把检索器接入[检索增强生成（RAG）](https://docs.langchain.com/oss/python/deepagents/retrieval.md)或其他大语言模型工作流。

本教程涵盖以下步骤：

1. 从 PDF 创建 `Document` 对象。
2. 生成嵌入向量。
3. 加载并切分 PDF。
4. 在向量存储中为文本块建立索引，按相似度查询。
5. 将向量存储包装成检索器。

本指南还给出了一个基于该搜索引擎的最简 RAG 实现。

### 相关概念 {#concepts}

本教程侧重文本检索，涉及以下概念：

- [`Document`（文档）](https://reference.langchain.com/python/langchain-core/documents/base/Document)
- [文本切分器（text splitters）](https://docs.langchain.com/oss/python/integrations/splitters.md)
- [嵌入向量](https://docs.langchain.com/oss/python/integrations/embeddings.md)
- [向量存储](https://docs.langchain.com/oss/python/integrations/vectorstores.md)和[检索器（retrievers）](https://docs.langchain.com/oss/python/integrations/retrievers.md)

## 准备工作 {#setup}

### 安装依赖 {#install-dependencies}

本教程使用 `pypdf` 包读取 PDF：

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install pypdf
```

```bash conda theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
conda install pypdf -c conda-forge
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add pypdf
```

详见[安装指南](https://docs.langchain.com/oss/python/langchain/install.md)。

### 配置 LangSmith {#configure-langsmith}

用 LangChain 构建的应用通常包含多个步骤，其间会多次调用大语言模型。
随着应用变复杂，能看清链（chain）或智能体（agent）内部发生了什么就很重要。
可以使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-knowledge-base)检查这些执行过程。

在上面的链接注册后，设置环境变量，即可开始记录执行追踪：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

如果在 Notebook 中操作，也可以这样设置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import getpass
import os

os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass()
```

## 创建文档对象 {#create-documents}

LangChain 的 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 表示一段文本及其元数据（metadata）。它有三个属性：

- `page_content`：保存文本内容的字符串。
- `metadata`：可保存任意元数据的字典。
- `id`（可选）：用于标识该文档的字符串。

`metadata` 可记录文档来源、与其他文档的关系等信息。单个 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 通常代表一个较大文档中的一段文本。

以下代码创建了几个示例文档：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.documents import Document

documents = [
    Document(
        page_content="Dogs are great companions, known for their loyalty and friendliness.",
        metadata={"source": "mammal-pets-doc"},
    ),
    Document(
        page_content="Cats are independent pets that often enjoy their own space.",
        metadata={"source": "mammal-pets-doc"},
    ),
]
```

## 生成嵌入向量 {#generate-embeddings}

向量搜索会把文本及其数值向量一起保存。查询时，把查询文本转成相同维数的向量，再用余弦相似度等指标找出相关文本。

LangChain 支持[多家供应商](https://docs.langchain.com/oss/python/integrations/embeddings.md)的嵌入模型。请选择用来将文本转换为数值向量的模型：

> [tab] OpenAI
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain-openai"
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("OPENAI_API_KEY"):
>     os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter API key for OpenAI: ")
>
> from langchain_openai import OpenAIEmbeddings
>
> embeddings = OpenAIEmbeddings(model="text-embedding-3-large")
> ```

> [tab] Azure
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain-openai"
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("AZURE_OPENAI_API_KEY"):
>     os.environ["AZURE_OPENAI_API_KEY"] = getpass.getpass("Enter API key for Azure: ")
>
> from langchain_openai import AzureOpenAIEmbeddings
>
> embeddings = AzureOpenAIEmbeddings(
>     azure_endpoint=os.environ["AZURE_OPENAI_ENDPOINT"],
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
>     openai_api_version=os.environ["AZURE_OPENAI_API_VERSION"],
> )
> ```

> [tab] Google Gemini
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-google-genai
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("GOOGLE_API_KEY"):
>     os.environ["GOOGLE_API_KEY"] = getpass.getpass("Enter API key for Google Gemini: ")
>
> from langchain_google_genai import GoogleGenerativeAIEmbeddings
>
> embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")
> ```

> [tab] Gemini Enterprise Agent Platform
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-google-vertexai
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_google_vertexai import VertexAIEmbeddings
>
> embeddings = VertexAIEmbeddings(model="text-embedding-005")
> ```

> [tab] AWS
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-aws
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_aws import BedrockEmbeddings
>
> embeddings = BedrockEmbeddings(model_id="amazon.titan-embed-text-v2:0")
> ```

> [tab] HuggingFace
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-huggingface
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_huggingface import HuggingFaceEmbeddings
>
> embeddings = HuggingFaceEmbeddings(
>     model_name="sentence-transformers/all-mpnet-base-v2",
>     encode_kwargs={"normalize_embeddings": True},
> )
> ```

> [tab] Ollama
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-ollama
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_ollama import OllamaEmbeddings
>
> embeddings = OllamaEmbeddings(model="llama3")
> ```

> [tab] Cohere
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-cohere
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("COHERE_API_KEY"):
>     os.environ["COHERE_API_KEY"] = getpass.getpass("Enter API key for Cohere: ")
>
> from langchain_cohere import CohereEmbeddings
>
> embeddings = CohereEmbeddings(model="embed-english-v3.0")
> ```

> [tab] MistralAI
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-mistralai
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("MISTRALAI_API_KEY"):
>     os.environ["MISTRALAI_API_KEY"] = getpass.getpass("Enter API key for MistralAI: ")
>
> from langchain_mistralai import MistralAIEmbeddings
>
> embeddings = MistralAIEmbeddings(model="mistral-embed")
> ```

> [tab] Nomic
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-nomic
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("NOMIC_API_KEY"):
>     os.environ["NOMIC_API_KEY"] = getpass.getpass("Enter API key for Nomic: ")
>
> from langchain_nomic import NomicEmbeddings
>
> embeddings = NomicEmbeddings(model="nomic-embed-text-v1.5")
> ```

> [tab] NVIDIA
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-nvidia-ai-endpoints
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("NVIDIA_API_KEY"):
>     os.environ["NVIDIA_API_KEY"] = getpass.getpass("Enter API key for NVIDIA: ")
>
> from langchain_nvidia_ai_endpoints import NVIDIAEmbeddings
>
> embeddings = NVIDIAEmbeddings(model="NV-Embed-QA")
> ```

> [tab] Voyage AI
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-voyageai
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("VOYAGE_API_KEY"):
>     os.environ["VOYAGE_API_KEY"] = getpass.getpass("Enter API key for Voyage AI: ")
>
> from langchain_voyageai import VoyageAIEmbeddings
>
> embeddings = VoyageAIEmbeddings(model="voyage-3")
> ```

> [tab] IBM watsonx
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-ibm
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("WATSONX_APIKEY"):
>     os.environ["WATSONX_APIKEY"] = getpass.getpass("Enter API key for IBM watsonx: ")
>
> from langchain_ibm import WatsonxEmbeddings
>
> embeddings = WatsonxEmbeddings(
>     model_id="ibm/slate-125m-english-rtrvr",
>     url="https://us-south.ml.cloud.ibm.com",
>     project_id="<WATSONX PROJECT_ID>",
> )
> ```

> [tab] 模拟嵌入（Fake）
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-core
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_core.embeddings import DeterministicFakeEmbedding
>
> embeddings = DeterministicFakeEmbedding(size=4096)
> ```

> [tab] Isaacus
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-isaacus
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import getpass
> import os
>
> if not os.environ.get("ISAACUS_API_KEY"):
>     os.environ["ISAACUS_API_KEY"] = getpass.getpass("Enter API key for Isaacus: ")
>
> from langchain_isaacus import IsaacusEmbeddings
>
> embeddings = IsaacusEmbeddings(model="kanon-2-embedder")
> ```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
vector_1 = embeddings.embed_query(documents[0].page_content)
vector_2 = embeddings.embed_query(documents[1].page_content)

assert len(vector_1) == len(vector_2)
print(f"Generated vectors of length {len(vector_1)}\n")
print(vector_1[:10])
```

```text wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Generated vectors of length 1536

[-0.008586574345827103, -0.03341241180896759, -0.008936782367527485, -0.0036674530711025, 0.010564599186182022, 0.009598285891115665, -0.028587326407432556, -0.015824200585484505, 0.0030416189692914486, -0.012899317778646946]
```

接着，将嵌入向量存入支持高效相似度搜索的向量存储。

## 选择向量存储 {#select-a-vector-store}

LangChain 的 [`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore) 对象可将文本和 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象写入存储，再按相似度查询。初始化时通常会传入[嵌入模型](https://docs.langchain.com/oss/python/integrations/embeddings.md)，用来把文本转换为数值向量。

LangChain 集成了[多种向量存储技术](https://docs.langchain.com/oss/python/integrations/vectorstores.md)。有些是托管服务，需要凭据；有些运行在独立的本地或第三方基础设施上；有些直接在内存中运行，适合轻量任务。请选择一个向量存储：

> [tab] 内存存储（In-memory）
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain-core"
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_core.vectorstores import InMemoryVectorStore
>
> vector_store = InMemoryVectorStore(embeddings)
> ```

> [tab] Amazon OpenSearch
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU  boto3
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from opensearchpy import RequestsHttpConnection
>
> service = "es"  # must set the service as 'es'
> region = "us-east-2"
> credentials = boto3.Session(
>     aws_access_key_id="xxxxxx", aws_secret_access_key="xxxxx"
> ).get_credentials()
> awsauth = AWS4Auth("xxxxx", "xxxxxx", region, service, session_token=credentials.token)
>
> vector_store = OpenSearchVectorSearch.from_documents(
>     docs,
>     embeddings,
>     opensearch_url="host url",
>     http_auth=awsauth,
>     timeout=300,
>     use_ssl=True,
>     verify_certs=True,
>     connection_class=RequestsHttpConnection,
>     index_name="test-index",
> )
> ```

> [tab] AstraDB
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain-astradb"
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_astradb import AstraDBVectorStore
>
> vector_store = AstraDBVectorStore(
>     embedding=embeddings,
>     api_endpoint=ASTRA_DB_API_ENDPOINT,
>     collection_name="astra_vector_langchain",
>     token=ASTRA_DB_APPLICATION_TOKEN,
>     namespace=ASTRA_DB_NAMESPACE,
> )
> ```

> [tab] Chroma
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-chroma
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_chroma import Chroma
>
> vector_store = Chroma(
>     collection_name="example_collection",
>     embedding_function=embeddings,
>     persist_directory="./chroma_langchain_db",  # Where to save data locally, remove if not necessary
> )
> ```

> [tab] Milvus
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-milvus
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_milvus import Milvus
>
> URI = "./milvus_example.db"
>
> vector_store = Milvus(
>     embedding_function=embeddings,
>     connection_args={"uri": URI},
>     index_params={"index_type": "FLAT", "metric_type": "L2"},
> )
> ```

> [tab] MongoDB
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-mongodb
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_mongodb import MongoDBAtlasVectorSearch
>
> vector_store = MongoDBAtlasVectorSearch(
>     embedding=embeddings,
>     collection=MONGODB_COLLECTION,
>     index_name=ATLAS_VECTOR_SEARCH_INDEX_NAME,
>     relevance_score_fn="cosine",
> )
> ```

> [tab] PGVector
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-postgres
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_postgres import PGVector
>
> vector_store = PGVector(
>     embeddings=embeddings,
>     collection_name="my_docs",
>     connection="postgresql+psycopg://...",
> )
> ```

> [tab] PGVectorStore
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-postgres
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_postgres import PGEngine, PGVectorStore
>
> pg_engine = PGEngine.from_connection_string(
>     url="postgresql+psycopg://..."
> )
>
> vector_store = PGVectorStore.create_sync(
>     engine=pg_engine,
>     table_name='test_table',
>     embedding_service=embeddings
> )
> ```

> [tab] Pinecone
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-pinecone
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_pinecone import PineconeVectorStore
> from pinecone import Pinecone
>
> pc = Pinecone(api_key=...)
> index = pc.Index(index_name)
>
> vector_store = PineconeVectorStore(embedding=embeddings, index=index)
> ```

> [tab] Qdrant
>
> ```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -qU langchain-qdrant
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from qdrant_client.models import Distance, VectorParams
> from langchain_qdrant import QdrantVectorStore
> from qdrant_client import QdrantClient
>
> client = QdrantClient(":memory:")
>
> vector_size = len(embeddings.embed_query("sample text"))
>
> if not client.collection_exists("test"):
>     client.create_collection(
>         collection_name="test",
>         vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE)
>     )
> vector_store = QdrantVectorStore(
>     client=client,
>     collection_name="test",
>     embedding=embeddings,
> )
> ```

## 加载并切分 PDF {#load-and-split-a-pdf}

先加载 PDF 内容，再将其切分成较小的文本块（chunks）以便建立索引。本示例使用[耐克 2023 年的 10-K 年报样本](https://github.com/langchain-ai/langchain/blob/v0.3/docs/docs/example_data/nke-10k-2023.pdf)。

运行示例前，请先下载 PDF 样本。将 `file_path`（Python）或 `filePath`（JavaScript）设为下载文件的绝对路径，也可以使用相对于当前工作目录的路径。

关于专用 PDF 加载器，包括 `PyPDFLoader` 和合作伙伴的包，请参阅 [PDF 文档加载器](https://docs.langchain.com/oss/python/integrations/document_loaders.md#pdfs)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pypdf
from langchain_core.documents import Document


# Below is a minimal helper for demonstration purposes.
def load_pdf_pages(file_path: str) -> list[Document]:
    reader = pypdf.PdfReader(file_path)
    return [
        Document(
            page_content=page.extract_text() or "",
            metadata={"source": file_path, "page": i},
        )
        for i, page in enumerate(reader.pages)
    ]


file_path = "../example_data/nke-10k-2023.pdf"
docs = load_pdf_pages(file_path)
print(len(docs))
```

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
107
```

按页切分对检索来说往往太粗。把页面进一步切成较小的文本块，才能避免相关段落淹没在周围的文本中。[`RecursiveCharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter) 按换行符等常见分隔符递归切分，直到各块达到目标大小。对于一般文本，推荐使用这一切分器。

设置 `add_start_index=True` 后，每个文本块的元数据都会包含 `start_index`，记录该块在原文中的字符偏移量。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_text_splitters import RecursiveCharacterTextSplitter

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000, chunk_overlap=200, add_start_index=True
)
all_splits = text_splitter.split_documents(docs)

print(len(all_splits))
```

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
516
```

## 为文档建立索引 {#index-documents}

将文本块写入向量存储并建立索引：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
ids = vector_store.add_documents(documents=all_splits)
```

大多数向量存储集成也支持连接现有存储，例如通过客户端或索引名连接。具体做法请查看对应的[集成文档](https://docs.langchain.com/oss/python/integrations/vectorstores.md)。

## 查询向量存储 {#query-the-vector-store}

将文档添加到 [`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore) 后，可以用以下方式查询：

- 同步查询或异步查询。
- 传入字符串或向量。
- 返回相似度评分，或只返回文档。
- 按相似度或[最大边际相关性（maximum marginal relevance，MMR）](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore/max_marginal_relevance_search)查询，后者兼顾相关性与多样性。

这些方法一般返回一组 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象。

### 按字符串搜索 {#search-by-string}

嵌入模型将文本映射为稠密向量，语义相近的文本在向量空间中也相距较近。因此，可以直接传入自然语言问题来检索相关段落：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
results = vector_store.similarity_search(
    "How many distribution centers does Nike have in the US?"
)

print(results[0])
```

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
page_content='direct to consumer operations sell products through the following number of retail stores in the United States:
U.S. RETAIL STORES NUMBER
NIKE Brand factory stores 213
NIKE Brand in-line stores (including employee-only stores) 74
Converse stores (including factory stores) 82
TOTAL 369
In the United States, NIKE has eight significant distribution centers. Refer to Item 2. Properties for further information.
2023 FORM 10-K 2' metadata={'page': 4, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 3125}
```

异步查询：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
results = await vector_store.asimilarity_search("When was Nike incorporated?")

print(results[0])
```

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
page_content='Table of Contents
PART I
ITEM 1. BUSINESS
GENERAL
NIKE, Inc. was incorporated in 1967 under the laws of the State of Oregon. As used in this Annual Report on Form 10-K (this "Annual Report"), the terms "we," "us," "our,"
"NIKE" and the "Company" refer to NIKE, Inc. and its predecessors, subsidiaries and affiliates, collectively, unless the context indicates otherwise.
Our principal business activity is the design, development and worldwide marketing and selling of athletic footwear, apparel, equipment, accessories and services. NIKE is
the largest seller of athletic footwear and apparel in the world. We sell our products through NIKE Direct operations, which are comprised of both NIKE-owned retail stores
and sales through our digital platforms (also referred to as "NIKE Brand Digital"), to retail accounts and to a mix of independent distributors, licensees and sales' metadata={'page': 3, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0}
```

### 返回评分 {#return-scores}

你可以在返回文档的同时获取相似度评分。不同供应商的评分定义可能不同。本例返回距离，距离越小表示越相似：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Note that providers implement different scores; the score here
# is a distance metric that varies inversely with similarity.

results = vector_store.similarity_search_with_score("What was Nike's revenue in 2023?")
doc, score = results[0]
print(f"Score: {score}\n")
print(doc)
```

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Score: 0.23699893057346344

page_content='Table of Contents
FISCAL 2023 NIKE BRAND REVENUE HIGHLIGHTS
The following tables present NIKE Brand revenues disaggregated by reportable operating segment, distribution channel and major product line:
FISCAL 2023 COMPARED TO FISCAL 2022
•NIKE, Inc. Revenues were $51.2 billion in fiscal 2023, which increased 10% and 16% compared to fiscal 2022 on a reported and currency-neutral basis, respectively.
The increase was due to higher revenues in North America, Europe, Middle East & Africa ("EMEA"), APLA and Greater China, which contributed approximately 7, 6,
2 and 1 percentage points to NIKE, Inc. Revenues, respectively.
•NIKE Brand revenues, which represented over 90% of NIKE, Inc. Revenues, increased 10% and 16% on a reported and currency-neutral basis, respectively. This
increase was primarily due to higher revenues in Men's, the Jordan Brand, Women's and Kids' which grew 17%, 35%,11% and 10%, respectively, on a wholesale
equivalent basis.' metadata={'page': 35, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0}
```

### 按向量搜索 {#search-by-vector}

也可以自行生成查询的嵌入向量，再用该向量搜索：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
embedding = embeddings.embed_query("How were Nike's margins impacted in 2023?")

results = vector_store.similarity_search_by_vector(embedding)
print(results[0])
```

```python wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
page_content='Table of Contents
GROSS MARGIN
FISCAL 2023 COMPARED TO FISCAL 2022
For fiscal 2023, our consolidated gross profit increased 4% to $22,292 million compared to $21,479 million for fiscal 2022. Gross margin decreased 250 basis points to
43.5% for fiscal 2023 compared to 46.0% for fiscal 2022 due to the following:
*Wholesale equivalent
The decrease in gross margin for fiscal 2023 was primarily due to:
•Higher NIKE Brand product costs, on a wholesale equivalent basis, primarily due to higher input costs and elevated inbound freight and logistics costs as well as
product mix;
•Lower margin in our NIKE Direct business, driven by higher promotional activity to liquidate inventory in the current period compared to lower promotional activity in
the prior period resulting from lower available inventory supply;
•Unfavorable changes in net foreign currency exchange rates, including hedges; and
•Lower off-price margin, on a wholesale equivalent basis.
This was partially offset by:' metadata={'page': 36, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0}
```

了解更多：

- [API 参考](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore)
- [各项集成的文档](https://docs.langchain.com/oss/python/integrations/vectorstores.md)

## 使用检索器 {#use-retrievers}

LangChain 的 [`VectorStore`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStore) 对象不是 [`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable) 的子类。[检索器](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever)属于 Runnable，因此支持同步和异步的调用与批处理方法，如 `invoke` 和 `batch`。

可以用向量存储构建检索器，也可以包装外部 API 等非向量数据来源。

本例直接包装 `similarity_search`，无需继承 `Retriever` 即可创建一个简单的检索器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import List

from langchain_core.documents import Document
from langchain_core.runnables import chain


@chain
def retriever(query: str) -> List[Document]:
    return vector_store.similarity_search(query, k=1)


retriever.batch(
    [
        "How many distribution centers does Nike have in the US?",
        "When was Nike incorporated?",
    ],
)
```

```text wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[[Document(metadata={'page': 4, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 3125}, page_content='direct to consumer operations sell products through the following number of retail stores in the United States:\nU.S. RETAIL STORES NUMBER\nNIKE Brand factory stores 213 \nNIKE Brand in-line stores (including employee-only stores) 74 \nConverse stores (including factory stores) 82 \nTOTAL 369 \nIn the United States, NIKE has eight significant distribution centers. Refer to Item 2. Properties for further information.\n2023 FORM 10-K 2')],
 [Document(metadata={'page': 3, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0}, page_content='Table of Contents\nPART I\nITEM 1. BUSINESS\nGENERAL\nNIKE, Inc. was incorporated in 1967 under the laws of the State of Oregon. As used in this Annual Report on Form 10-K (this "Annual Report"), the terms "we," "us," "our,"\n"NIKE" and the "Company" refer to NIKE, Inc. and its predecessors, subsidiaries and affiliates, collectively, unless the context indicates otherwise.\nOur principal business activity is the design, development and worldwide marketing and selling of athletic footwear, apparel, equipment, accessories and services. NIKE is\nthe largest seller of athletic footwear and apparel in the world. We sell our products through NIKE Direct operations, which are comprised of both NIKE-owned retail stores\nand sales through our digital platforms (also referred to as "NIKE Brand Digital"), to retail accounts and to a mix of independent distributors, licensees and sales')]]
```

向量存储的 `as_retriever` 方法会返回一个 [`VectorStoreRetriever`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever)。可通过 `search_type` 和 `search_kwargs` 选择底层搜索方法并设置参数。用以下代码可以实现与上例相同的效果：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
retriever = vector_store.as_retriever(
    search_type="similarity",
    search_kwargs={"k": 1},
)

retriever.batch(
    [
        "How many distribution centers does Nike have in the US?",
        "When was Nike incorporated?",
    ],
)
```

```text wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[[Document(metadata={'page': 4, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 3125}, page_content='direct to consumer operations sell products through the following number of retail stores in the United States:\nU.S. RETAIL STORES NUMBER\nNIKE Brand factory stores 213 \nNIKE Brand in-line stores (including employee-only stores) 74 \nConverse stores (including factory stores) 82 \nTOTAL 369 \nIn the United States, NIKE has eight significant distribution centers. Refer to Item 2. Properties for further information.\n2023 FORM 10-K 2')],
 [Document(metadata={'page': 3, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0}, page_content='Table of Contents\nPART I\nITEM 1. BUSINESS\nGENERAL\nNIKE, Inc. was incorporated in 1967 under the laws of the State of Oregon. As used in this Annual Report on Form 10-K (this "Annual Report"), the terms "we," "us," "our,"\n"NIKE" and the "Company" refer to NIKE, Inc. and its predecessors, subsidiaries and affiliates, collectively, unless the context indicates otherwise.\nOur principal business activity is the design, development and worldwide marketing and selling of athletic footwear, apparel, equipment, accessories and services. NIKE is\nthe largest seller of athletic footwear and apparel in the world. We sell our products through NIKE Direct operations, which are comprised of both NIKE-owned retail stores\nand sales through our digital platforms (also referred to as "NIKE Brand Digital"), to retail accounts and to a mix of independent distributors, licensees and sales')]]
```

`VectorStoreRetriever` 支持 `"similarity"`（默认）、`"mmr"`（最大边际相关性）和 `"similarity_score_threshold"` 三种搜索类型。最后一种会按相似度评分筛选文档。

检索器也能用在[检索增强生成（RAG）](https://docs.langchain.com/oss/python/deepagents/retrieval.md)等更复杂的应用中。这类应用会把问题和检索到的上下文一起放入发送给大语言模型的提示词。关于如何搭建这类应用，请参阅 [RAG 教程](https://docs.langchain.com/oss/python/deepagents/rag.md)。

## 后续步骤 {#next-steps}

现在你已了解如何为 PDF 文档构建语义搜索引擎。

更多信息：

- [可用的嵌入集成](https://docs.langchain.com/oss/python/integrations/embeddings.md)
- [可用的向量存储集成](https://docs.langchain.com/oss/python/integrations/vectorstores.md)

继续了解 RAG：

- [检索概览](https://docs.langchain.com/oss/python/deepagents/retrieval.md)
- [使用 Deep Agents 实现 RAG](https://docs.langchain.com/oss/python/deepagents/rag.md)
- [评估 RAG 应用](https://docs.langchain.com/langsmith/evaluate-rag-tutorial.md)

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/knowledge-base.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
