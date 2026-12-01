---
title: "Graph RAG integration"
titleZh: "Graph RAG 集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/graph_rag"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 Graph RAG 检索器。"
integration:
  name: Graph RAG
  pypi: langchain-graph-retriever
---

# Graph RAG 集成

本指南介绍 Graph RAG。要了解
受支持的所有功能及配置，请参阅
[Graph RAG 项目页面](https://datastax.github.io/graph-rag/)。

## 概览 {#overview}

`langchain-graph-retriever` 包中的 `GraphRetriever` 是一个 LangChain
[检索器](/oss/deepagents/retrieval/)。它将向量上的**非结构化**相似度搜索
与元数据属性上的**结构化**遍历结合起来，从而
在**现有**向量存储上实现基于图的检索。

### 集成详情 {#integration-details}

| 检索器 | 源代码 | PyPI 软件包 | 最新版本 | 项目页面 |
| :--- | :--- | :---: | :---: | :---: |
| `GraphRetriever` | [github.com/datastax/graph-rag](https://github.com/datastax/graph-rag/tree/main/packages/langchain-graph-retriever) | [`langchain-graph-retriever`](https://pypi.org/project/langchain-graph-retriever/) | ![PyPI 最新版本](https://img.shields.io/pypi/v/langchain-graph-retriever?style=flat-square&label=%20&color=orange) | [Graph RAG](https://datastax.github.io/graph-rag/) |

## 优势 {#benefits}

* [**基于现有元数据建立链接：**](https://datastax.github.io/graph-rag/guide/get-started/)
  直接使用现有元数据字段，无需额外处理。
  这样可以从现有向量存储检索更多相关内容。

* [**按需修改链接：**](https://datastax.github.io/graph-rag/guide/edges/)
  可以动态指定图中的边，
  根据问题遍历不同的关系。

* [**可插拔的遍历策略：**](https://datastax.github.io/graph-rag/guide/strategies/)
  选择 Eager 或 MMR 等内置遍历策略，
  或用自定义逻辑决定应探索哪些节点。

* [**兼容多种存储：**](https://datastax.github.io/graph-rag/guide/adapters/)
  适配器已支持多种向量存储，
  也很容易扩展到其他存储。

## 准备工作 {#setup}

### 安装 {#installation}

此检索器由 `langchain-graph-retriever` 包提供。

```bash pip
pip install -qU langchain-graph-retriever
```

```bash uv
uv add langchain-graph-retriever
```
## 实例化 {#instantiation}

下面的示例演示如何在
一组关于动物的示例文档上进行图遍历。

### 前提条件 {#prerequisites}

1. 确保已安装 Python 3.10 或更高版本。

1. 安装以下提供示例数据的包：

```bash
pip install -qU graph_rag_example_helpers
```

1. 下载测试文档：

```python
from graph_rag_example_helpers.datasets.animals import fetch_documents
animals = fetch_documents()
```

1. 选择嵌入模型。下方的向量存储示例会使用得到的 `embeddings` 对象：


<details>
<summary>OpenAI</summary>

```shell
pip install -U "langchain-openai"
```

```python
import getpass
import os

if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("Enter API key for OpenAI: ")

from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-large")
```

</details>


<details>
<summary>Azure</summary>

```shell
pip install -U "langchain-openai"
```

```python
import getpass
import os

if not os.environ.get("AZURE_OPENAI_API_KEY"):
    os.environ["AZURE_OPENAI_API_KEY"] = getpass.getpass("Enter API key for Azure: ")

from langchain_openai import AzureOpenAIEmbeddings

embeddings = AzureOpenAIEmbeddings(
    azure_endpoint=os.environ["AZURE_OPENAI_ENDPOINT"],
    azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
    openai_api_version=os.environ["AZURE_OPENAI_API_VERSION"],
)
```

</details>


<details>
<summary>Google Gemini</summary>

```shell
pip install -qU langchain-google-genai
```

```python
import getpass
import os

if not os.environ.get("GOOGLE_API_KEY"):
    os.environ["GOOGLE_API_KEY"] = getpass.getpass("Enter API key for Google Gemini: ")

from langchain_google_genai import GoogleGenerativeAIEmbeddings

embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")
```

</details>


<details>
<summary>Gemini Enterprise Agent Platform</summary>

```shell
pip install -qU langchain-google-vertexai
```

```python
from langchain_google_vertexai import VertexAIEmbeddings

embeddings = VertexAIEmbeddings(model="text-embedding-005")
```

</details>



<details>
<summary>AWS</summary>

```shell
pip install -qU langchain-aws
```

```python
from langchain_aws import BedrockEmbeddings

embeddings = BedrockEmbeddings(model_id="amazon.titan-embed-text-v2:0")
```

</details>



<details>
<summary>HuggingFace</summary>

```shell
pip install -qU langchain-huggingface
```

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-mpnet-base-v2",
    encode_kwargs={"normalize_embeddings": True},
)
```

</details>



<details>
<summary>Ollama</summary>

```shell
pip install -qU langchain-ollama
```

```python
from langchain_ollama import OllamaEmbeddings

embeddings = OllamaEmbeddings(model="llama3")
```

</details>



<details>
<summary>Cohere</summary>

```shell
pip install -qU langchain-cohere
```

```python
import getpass
import os

if not os.environ.get("COHERE_API_KEY"):
    os.environ["COHERE_API_KEY"] = getpass.getpass("Enter API key for Cohere: ")

from langchain_cohere import CohereEmbeddings

embeddings = CohereEmbeddings(model="embed-english-v3.0")
```

</details>



<details>
<summary>MistralAI</summary>

```shell
pip install -qU langchain-mistralai
```

```python
import getpass
import os

if not os.environ.get("MISTRALAI_API_KEY"):
    os.environ["MISTRALAI_API_KEY"] = getpass.getpass("Enter API key for MistralAI: ")

from langchain_mistralai import MistralAIEmbeddings

embeddings = MistralAIEmbeddings(model="mistral-embed")
```

</details>



<details>
<summary>Nomic</summary>

```shell
pip install -qU langchain-nomic
```

```python
import getpass
import os

if not os.environ.get("NOMIC_API_KEY"):
    os.environ["NOMIC_API_KEY"] = getpass.getpass("Enter API key for Nomic: ")

from langchain_nomic import NomicEmbeddings

embeddings = NomicEmbeddings(model="nomic-embed-text-v1.5")
```

</details>



<details>
<summary>NVIDIA</summary>

```shell
pip install -qU langchain-nvidia-ai-endpoints
```

```python
import getpass
import os

if not os.environ.get("NVIDIA_API_KEY"):
    os.environ["NVIDIA_API_KEY"] = getpass.getpass("Enter API key for NVIDIA: ")

from langchain_nvidia_ai_endpoints import NVIDIAEmbeddings

embeddings = NVIDIAEmbeddings(model="NV-Embed-QA")
```

</details>



<details>
<summary>Voyage AI</summary>

```shell
pip install -qU langchain-voyageai
```

```python
import getpass
import os

if not os.environ.get("VOYAGE_API_KEY"):
    os.environ["VOYAGE_API_KEY"] = getpass.getpass("Enter API key for Voyage AI: ")

from langchain_voyageai import VoyageAIEmbeddings

embeddings = VoyageAIEmbeddings(model="voyage-3")
```

</details>



<details>
<summary>IBM watsonx</summary>

```shell
pip install -qU langchain-ibm
```

```python
import getpass
import os

if not os.environ.get("WATSONX_APIKEY"):
    os.environ["WATSONX_APIKEY"] = getpass.getpass("Enter API key for IBM watsonx: ")

from langchain_ibm import WatsonxEmbeddings

embeddings = WatsonxEmbeddings(
    model_id="ibm/slate-125m-english-rtrvr",
    url="https://us-south.ml.cloud.ibm.com",
    project_id="<WATSONX PROJECT_ID>",
)
```

</details>



<details>
<summary>模拟嵌入</summary>

```shell
pip install -qU langchain-core
```

```python
from langchain_core.embeddings import DeterministicFakeEmbedding

embeddings = DeterministicFakeEmbedding(size=4096)
```

</details>



<details>
<summary>Isaacus</summary>

```shell
pip install -qU langchain-isaacus
```

```python
import getpass
import os

if not os.environ.get("ISAACUS_API_KEY"):
    os.environ["ISAACUS_API_KEY"] = getpass.getpass("Enter API key for Isaacus: ")

from langchain_isaacus import IsaacusEmbeddings

embeddings = IsaacusEmbeddings(model="kanon-2-embedder")
```

</details>


### 向向量存储加载数据 {#populating-the-vector-store}

本节介绍如何将示例数据加载到不同的向量存储中。

如果需要选择下列某个向量存储，
或希望添加对其他向量存储的支持，请参阅
[适配器和受支持的存储](https://datastax.github.io/graph-rag/guide/adapters/)。


<details>
<summary>AstraDB</summary>

安装 `langchain-graph-retriever` 包及 `astra` 可选依赖：

```bash
pip install "langchain-graph-retriever[astra]"
```

然后创建向量存储并加载测试文档：

```python
from langchain_astradb import AstraDBVectorStore

vector_store = AstraDBVectorStore.from_documents(
    documents=animals,
    embedding=embeddings,
    collection_name="animals",
    api_endpoint=ASTRA_DB_API_ENDPOINT,
    token=ASTRA_DB_APPLICATION_TOKEN,
)
```
有关 `ASTRA_DB_API_ENDPOINT` 和 `ASTRA_DB_APPLICATION_TOKEN` 凭据，
请参阅 [AstraDB 向量存储指南](/oss/integrations/vectorstores/astradb)。

> [!NOTE]
>
> 如需快速进行初始测试，可以使用 **InMemory** 向量存储。


</details>


<details>
<summary>Chroma</summary>

安装 `langchain-graph-retriever` 包及 `chroma` 可选依赖：

```bash
pip install "langchain-graph-retriever[chroma]"
```

然后创建向量存储并加载测试文档：

```python
from langchain_chroma.vectorstores import Chroma
from langchain_graph_retriever.transformers import ShreddingTransformer

vector_store = Chroma.from_documents(
    documents=list(ShreddingTransformer().transform_documents(animals)),
    embedding=embeddings,
    collection_name="animals",
)
```

有关如何建立 Chroma 连接，请参阅 [Chroma 向量存储指南](/oss/integrations/vectorstores/chroma)。

> [!NOTE]
>
> Chroma 不支持搜索嵌套元数据。因此，
> 插入文档时需要使用 [`ShreddingTransformer`](https://datastax.github.io/graph-rag/reference/langchain_graph_retriever/transformers/#langchain_graph_retriever.transformers.shredding.ShreddingTransformer)
> 处理元数据。


</details>


<details>
<summary>InMemory</summary>

安装 `langchain-graph-retriever` 包：

```bash
pip install "langchain-graph-retriever"
```

然后创建向量存储并加载测试文档：

```python
from langchain_core.vectorstores import InMemoryVectorStore

vector_store = InMemoryVectorStore.from_documents(
    documents=animals,
    embedding=embeddings,
)
```

> [!TIP]
>
> 使用 `InMemoryVectorStore` 是上手 Graph RAG 最快的方式，
> 但不建议在生产中使用。
> 生产环境建议选择 **AstraDB** 或 **OpenSearch**。


</details>


### 图遍历 {#graph-traversal}

该图检索器从与查询最匹配的一种动物出发，
遍历到其他具有相同 `habitat`（栖息地）和/或 `origin`（原产地）的动物。

```python
from graph_retriever.strategies import Eager
from langchain_graph_retriever import GraphRetriever

traversal_retriever = GraphRetriever(
    store = vector_store,
    edges = [("habitat", "habitat"), ("origin", "origin")],
    strategy = Eager(k=5, start_k=1, max_depth=2),
)
```

上面的代码创建了一个图遍历检索器。它
以最相近的一种动物为起点（`start_k=1`），检索 5 篇文档（`k=5`），
并将搜索范围限制在离起点不超过两步的文档（`max_depth=2`）。

`edges` 定义了遍历时如何利用元数据值。在此示例中，
具有相同 `habitat` 和/或 `origin` 的动物彼此相连。

```python
results = traversal_retriever.invoke("what animals could be found near a capybara?")

for doc in results:
    print(f"{doc.id}: {doc.page_content}")
```
```text
capybara: capybaras are the largest rodents in the world and are highly social animals.
heron: herons are wading birds known for their long legs and necks, often seen near water.
crocodile: crocodiles are large reptiles with powerful jaws and a long lifespan, often living over 70 years.
frog: frogs are amphibians known for their jumping ability and croaking sounds.
duck: ducks are waterfowl birds known for their webbed feet and quacking sounds.
```

图遍历利用数据中的结构化关系提升检索质量。
与下文的标准相似度搜索相比，
它还可以清楚地说明为什么选中了这些文档。

在本例中，文档 `capybara`、`heron`、`frog`、`crocodile` 和 `newt`
的元数据都标注为 `habitat=wetlands`（湿地）。
这有助于提高文档相关性和大语言模型的回答质量。

### 与标准检索对比 {#comparison-to-standard-retrieval}

当 `max_depth=0` 时，图遍历检索器的行为与标准检索器相同：

```python
standard_retriever = GraphRetriever(
    store = vector_store,
    edges = [("habitat", "habitat"), ("origin", "origin")],
    strategy = Eager(k=5, start_k=5, max_depth=0),
)
```

这会创建一个从最相近的 5 种动物（`start_k=5`）出发的检索器，
它不做遍历，直接返回这 5 个结果（`max_depth=0`）。
在这种情况下，图中边的定义会被忽略。

这基本等同于：

```python
standard_retriever = vector_store.as_retriever(search_kwargs={"k":5})
```

采用上述任一方式，调用检索器后都会返回：

```python
results = standard_retriever.invoke("what animals could be found near a capybara?")

for doc in results:
    print(f"{doc.id}: {doc.page_content}")
```

```text
capybara: capybaras are the largest rodents in the world and are highly social animals.
iguana: iguanas are large herbivorous lizards often found basking in trees and near water.
guinea pig: guinea pigs are small rodents often kept as pets due to their gentle and social nature.
hippopotamus: hippopotamuses are large semi-aquatic mammals known for their massive size and territorial behavior.
boar: boars are wild relatives of pigs, known for their tough hides and tusks.
```

这些文档仅凭相似度归在一起，
存储中的结构化信息会被忽略。与图检索相比，
返回的结果有用来回答查询的可能性更小，
因此文档相关性可能下降。

## 使用方法 {#usage}

如上例所示，使用 `invoke` 发起检索查询。

## API 参考 {#api-reference}

要查看所有可用参数和高级配置，请参阅
[Graph RAG API 参考](https://datastax.github.io/graph-rag/reference/)。
