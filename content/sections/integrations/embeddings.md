---
title: "Embedding model integrations"
titleZh: "嵌入模型集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/index"
status: "translated"
descriptionZh: "使用 LangChain Python 接入嵌入模型。"
---

# 嵌入模型集成

## 概览 {#overview}


> [!NOTE]
>
> 本页介绍**文本嵌入模型**。LangChain 目前不支持多模态嵌入。
>
> 参阅[常用嵌入模型](#top-integrations)。


嵌入模型将句子、段落或帖子等原始文本转换为固定长度的数值向量，用来表达其**语义**。借助这些向量，机器可按含义比较和搜索文本，而不必匹配原词。

在向量空间中，表达相近含义的文本会彼此接近。例如，嵌入检索不只匹配*“机器学习”*这个短语，还能找到用其他说法讨论相关概念的文档。


> **集成组件**
>
> 箭头表示常见的检索流程。加粗的组件是本页的主题。
>
> **典型检索流程**：[文档加载器](/oss/python/integrations/document_loaders) → [文本切分器](/oss/python/integrations/splitters) → **嵌入模型（当前页）** → [向量存储](/oss/python/integrations/vectorstores) → [检索器](/oss/python/integrations/retrievers) → [对话模型](/oss/python/integrations/chat)
>
> **智能体能力**：[工具](/oss/python/integrations/tools) · [中间件](/oss/python/integrations/middleware)
>
> **执行与状态**：[沙箱](/oss/python/integrations/sandboxes) · [后端](/oss/python/integrations/backends) · [检查点存储器](/oss/python/integrations/checkpointers) · [长期记忆存储](/oss/python/integrations/long-term-memory)


### 工作原理 {#how-it-works}

1. **向量化**：模型把每个输入字符串编码成高维向量。
2. **相似度评分**：使用数学指标比较向量，衡量原始文本的语义接近程度。

### 相似度指标 {#similarity-metrics}

常用的嵌入比较指标有以下几种：

* **余弦相似度**：根据两个向量的夹角衡量相似度。
* **欧氏距离**：衡量两点间的直线距离。
* **点积**：衡量一个向量在另一个向量方向上的投影程度。

下面演示如何计算两个向量的余弦相似度：

```python
import numpy as np

def cosine_similarity(vec1, vec2):
    dot = np.dot(vec1, vec2)
    return dot / (np.linalg.norm(vec1) * np.linalg.norm(vec2))

similarity = cosine_similarity(query_embedding, document_embedding)
print("Cosine Similarity:", similarity)
```

## 接口 {#interface}

LangChain 通过 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 为 OpenAI、Cohere、Hugging Face 等文本嵌入模型提供标准接口。

接口提供两种主要方法：

* `embed_documents(texts: List[str]) → List[List[float]]`：为一组文档生成嵌入向量。
* `embed_query(text: str) → List[float]`：为一条查询生成嵌入向量。


> [!NOTE]
>
> 接口允许为查询和文档采用不同的嵌入策略，但多数供应商实际采用同一种策略。


## 常用集成 {#top-integrations}


| 集成 | 下载次数 |
| :--- | :--- |
| [`AzureOpenAIEmbeddings`](/oss/integrations/embeddings/azure_openai) | <span data-sort-value="41000000"><a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpenAIEmbeddings`](/oss/integrations/embeddings/openai) | <span data-sort-value="41000000"><a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`GoogleGenerativeAIEmbeddings`](/oss/integrations/embeddings/google_generative_ai) | <span data-sort-value="16000000"><a href="https://pypi.org/project/langchain-google-genai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-genai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OllamaEmbeddings`](/oss/integrations/embeddings/ollama) | <span data-sort-value="2000000"><a href="https://pypi.org/project/langchain-ollama/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-ollama/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`HuggingFaceEmbeddings (Sentence Transformers)`](/oss/integrations/embeddings/sentence_transformers) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-huggingface/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-huggingface/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MistralAIEmbeddings`](/oss/integrations/embeddings/mistralai) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-mistralai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mistralai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CohereEmbeddings`](/oss/integrations/embeddings/cohere) | <span data-sort-value="592000"><a href="https://pypi.org/project/langchain-cohere/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cohere/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`NVIDIAEmbeddings`](/oss/integrations/embeddings/nvidia_ai_endpoints) | <span data-sort-value="573000"><a href="https://pypi.org/project/langchain-nvidia-ai-endpoints/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-nvidia-ai-endpoints/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DatabricksEmbeddings`](/oss/integrations/embeddings/databricks) | <span data-sort-value="544000"><a href="https://pypi.org/project/databricks-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/databricks-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PerplexityEmbeddings`](/oss/integrations/embeddings/perplexity) | <span data-sort-value="303000"><a href="https://pypi.org/project/langchain-perplexity/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-perplexity/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`TogetherEmbeddings`](/oss/integrations/embeddings/together) | <span data-sort-value="80000"><a href="https://pypi.org/project/langchain-together/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-together/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |



### 常见部署方式 {#common-deployment-patterns}

实际应用中，多数团队会选择以下四种方式之一：

1. 托管的旗舰模型：OpenAI `text-embedding-3-large`、Cohere `embed-english-v3`、Google `gemini-embedding-001`、Voyage `voyage-3`。一次 API 调用即可获得高质量结果，无需本地基础设施。代价是按次付费，并且数据需要传出自己的环境。
2. 本地开源模型：`BAAI/bge-*`、`mixedbread-ai/mxbai-embed-*`、`Qwen/Qwen3-Embedding-*`、`nomic-ai/modernbert-embed-*`、`sentence-transformers/all-*`。一次下载，到处运行。没有按次费用，数据也不离开你的环境。规模较小时，CPU 推理通常比调用托管 API 慢；使用 GPU 时，速度可能相当，甚至更快。
3. 本地开源专用模型：针对你的领域、语言或任务微调模型。从表现良好的开源基础模型（如 `BAAI/bge-m3`）入手，即使只用几千组领域内的查询与文档对做微调，也常能在该领域的检索准确率上胜过托管旗舰模型。
4. 生产规模的自托管：使用 [Text Embeddings Inference（TEI）](https://github.com/huggingface/text-embeddings-inference) 或 Ollama 提供同样的开源模型，既可运行基础模型，也可运行微调版。这样既有本地推理的成本优势，又具备托管服务的水平扩展能力和易用的 API。

LangChain 以同样的方式对待四种方案：实例化一个 `Embeddings` 的子类并交给向量存储或检索器。方案（2）和（3）使用 `HuggingFaceEmbeddings`；方案（4）用 `OpenAIEmbeddings` 对接 TEI 的 OpenAI 兼容端点，也可以使用 `OllamaEmbeddings`。

### 需要权衡的因素 {#factors-to-weigh}

#### 质量 {#quality}

先看 [MTEB 排行榜](https://huggingface.co/spaces/mteb/leaderboard)。MTEB 在检索、聚类、分类和重排等任务上评估嵌入模型，是事实上的业界参考。按目标语言和任务筛选，RAG 最常用的是检索。

排行榜成绩不一定能复现在你的场景中。做决定前，先用自有数据进行小规模评估。LangSmith 提供相应工具，见[评估指南](/langsmith/evaluation-concepts)。

#### 成本 {#cost}

托管嵌入通常每百万令牌收取几美分到约 0.15 美元。若语料库只嵌入一次、每天查询数千次，查询通常是成本的主要来源。

本地推理不按次收费，但需要 CPU（较慢）或 GPU（设备或云服务成本）。成本平衡点因工作负载而异：低流量个人项目在 CPU 上基本不花钱；中等流量的生产应用中，用单个 GPU 通过 TEI 提供本地模型，单位成本往往低于托管服务。

#### 延迟 {#latency}

托管嵌入 API 每次请求大约增加 50–200 毫秒网络延迟。本地 CPU 运行小型模型（如 `all-MiniLM-L6-v2` 同级模型）处理短查询约需 10–100 毫秒，大模型约需 50–500 毫秒。本地 GPU 推理通常比请求托管 API 的往返时间短。

批量建立索引时，吞吐量比单次请求延迟更重要。TEI 和多进程本地推理会尽量批量处理。在 GPU 上运行 `HuggingFaceEmbeddings` 时，可考虑设置 `encode_kwargs={"batch_size": 64}` 或更大的批量。

#### 向量维度 {#dimensionality}

嵌入维度会影响向量存储占用和查询计算量。常见维度如下：

- 384（小型 Sentence Transformers 模型，如 `all-MiniLM-L6-v2`）
- 768（中型 ST 模型，如 `all-mpnet-base-v2`、`bge-base`）
- 1024（`bge-large`、Cohere v3、Voyage）
- 1536（OpenAI `text-embedding-3-small`、Qwen3-Embedding-0.6B）
- 3072 及以上（OpenAI `text-embedding-3-large`、Qwen3-Embedding-4B/8B）

维度更大的向量通常更准确，但会占用更多存储和查询算力。OpenAI `text-embedding-3-*`、`mixedbread-ai/mxbai-embed-large-v1`、采用 Matryoshka 训练的 ST 模型和 Qwen3-Embedding 等现代模型都支持**截断**，即缩减向量维度，同时让质量的下降尽量平缓。这适合在较小的索引中容纳更多向量。

#### 上下文长度 {#context-length}

多数经典嵌入模型（如 `all-mpnet-base-v2`、经典 BGE）最多支持 512 个令牌。较新的模型支持更长的上下文：

- `nomic-ai/modernbert-embed-base`: 8192 代币
- `Alibaba-NLP/gte-multilingual-base`: 8192 代币
- `BAAI/bge-m3`: 8192 代币
- OpenAI `text-embedding-3-*`：8191 个令牌

如果切出的块很长，例如整页技术文档或法律条文，优先使用支持长上下文的模型。对较短的块，512 个令牌的上限通常不构成限制。

#### 多语言支持 {#multilingual-support}

做多语言检索时，请选择在目标语言上训练过的模型。以下是适合作为默认选择的模型：

- 开源：`BAAI/bge-m3`、`intfloat/multilingual-e5-*`、`Alibaba-NLP/gte-multilingual-*`、`Qwen/Qwen3-Embedding-*`（通过 `HuggingFaceEmbeddings` 使用）
- 托管：Cohere `embed-multilingual-v3`、OpenAI `text-embedding-3-*`

#### 查询和文档提示词 {#query-and-document-prompts}

E5、BGE、Qwen3-Embedding 和 GTE 等多种现代开源模型，在训练时为查询和文档使用不同的文本前缀。查询时用错前缀常会导致质量下降。使用 `HuggingFaceEmbeddings` 时请显式传入提示词：

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="intfloat/e5-large-v2",
    encode_kwargs={"prompt": "passage: "},
    query_encode_kwargs={"prompt": "query: "},
)
```

请查看 Hugging Face 上相应模型卡片给出的建议提示词文本。

#### 许可 {#licensing}

多数流行开源嵌入模型采用宽松许可，例如 Apache 2.0 或 MIT。少数近期发布的专用模型需要商业许可才能用于生产。上线前请查阅每个模型的许可。

### 单向量稠密嵌入之外的方案 {#beyond-single-vector-dense-embeddings}

默认做法是每个块生成一个稠密向量，但还可采用其他方式。

#### 稀疏检索与混合检索 {#sparse-and-hybrid-retrieval}

对产品编码、命名实体和代码标识符等需要精确匹配的查询，稠密嵌入不如关键词索引。混合检索把稠密索引与 BM25 或稀疏神经检索索引（例如 SPLADE 或 `BAAI/bge-m3` 的稀疏输出）结合，同时满足两类查询。

#### 后期交互与多向量 {#late-interaction-and-multi-vector}

ColBERT 类型的模型为每个令牌而非每个块生成一个向量，再以迟交互方式为查询和文档打分。处理复杂查询时，这通常比单向量稠密检索更准确，但存储成本更高，索引也更复杂。目前这类开源模型包括 `jinaai/jina-colbert-v2`、`answerdotai/answerai-colbert-small-v1`，以及 `lightonai/LateOn` 等较新的迟交互变体。LangChain 的内置检索器针对单向量嵌入；迟交互通常需要专用索引，例如 Vespa、Qdrant 的多向量功能或 PyLate。

### 入门建议 {#starting-points}

如果只需要一个可以运行的起点：

- 快速原型，托管：`OpenAIEmbeddings(model="text-embedding-3-small")`
- 快速原型，本地，无需 API 密钥：`HuggingFaceEmbeddings(model_name="sentence-transformers/all-mpnet-base-v2", encode_kwargs={"normalize_embeddings": True})`
- 生产环境，托管，质量优先：`VoyageAIEmbeddings(model="voyage-3")` 或 `OpenAIEmbeddings(model="text-embedding-3-large")`
- 生产环境，开源，质量优先：使用 TEI 提供 `HuggingFaceEmbeddings(model_name="BAAI/bge-m3", encode_kwargs={"normalize_embeddings": True})`
- 多语言，开源：`HuggingFaceEmbeddings(model_name="intfloat/multilingual-e5-large")`，并配置查询与文档的提示词

用自己的数据衡量检索质量，并据此迭代。

## 缓存 {#caching}

嵌入可以存储或暂时缓存，避免重复计算。

可以使用 `CacheBackedEmbeddings` 缓存嵌入。这个包装器把嵌入保存到键值存储，使用文本的哈希值作为缓存键。

推荐使用 `from_bytes_store` 初始化 `CacheBackedEmbeddings`。该方法接受以下参数：

- **`underlying_embedder`**：生成嵌入时使用的嵌入模型。
- **`document_embedding_cache`**：用于缓存文档嵌入的任意 [`ByteStore`](/oss/integrations/stores/)。
- **`batch_size`**：（可选，默认为 `None`）每次更新存储前生成嵌入的文档数。
- **`namespace`**：（可选，默认为 `""`）文档缓存的命名空间，用于避免键冲突。例如，可以将其设为嵌入模型的名称。
- **`query_embedding_cache`**：（可选，默认为 `None`）用于缓存查询嵌入的 [`ByteStore`](/oss/integrations/stores/)；设为 `True` 则复用文档缓存的存储。


> [!TIP]
>
> - 使用不同嵌入模型时，务必设置 `namespace` 参数以避免冲突。
> - `CacheBackedEmbeddings` 默认不缓存查询嵌入。要启用此功能，请指定 `query_embedding_cache`。


```python
import time
from langchain_classic.embeddings import CacheBackedEmbeddings  # [!code highlight]
from langchain_classic.storage import LocalFileStore # [!code highlight]
from langchain_core.vectorstores import InMemoryVectorStore

# Create your underlying embeddings model
underlying_embeddings = ... # e.g., OpenAIEmbeddings(), HuggingFaceEmbeddings(), etc.

# Store persists embeddings to the local filesystem
# This isn't for production use, but is useful for local
store = LocalFileStore("./cache/") # [!code highlight]

cached_embedder = CacheBackedEmbeddings.from_bytes_store(
    underlying_embeddings,
    store,
    namespace=underlying_embeddings.model
)

# Example: caching a query embedding
tic = time.time()
print(cached_embedder.embed_query("Hello, world!"))
print(f"First call took: {time.time() - tic:.2f} seconds")

# Subsequent calls use the cache
tic = time.time()
print(cached_embedder.embed_query("Hello, world!"))
print(f"Second call took: {time.time() - tic:.2f} seconds")
```

在生产环境中，通常应采用数据库或云存储等更稳健的持久化存储。可用选项请参阅[存储集成](/oss/integrations/stores/)。

## 全部嵌入模型 {#all-embedding-models}


| 集成 | 下载次数 |
| :--- | :--- |
| [`AzureOpenAIEmbeddings`](/oss/integrations/embeddings/azure_openai) | <span data-sort-value="41000000"><a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpenAIEmbeddings`](/oss/integrations/embeddings/openai) | <span data-sort-value="41000000"><a href="https://pypi.org/project/langchain-openai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Gemini Enterprise Agent Platform`](/oss/integrations/embeddings/google_vertex_ai) | <span data-sort-value="30000000"><a href="https://pypi.org/project/langchain-google-vertexai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-vertexai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`GoogleGenerativeAIEmbeddings`](/oss/integrations/embeddings/google_generative_ai) | <span data-sort-value="16000000"><a href="https://pypi.org/project/langchain-google-genai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-genai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BedrockEmbeddings`](/oss/integrations/embeddings/bedrock) | <span data-sort-value="9000000"><a href="https://pypi.org/project/langchain-aws/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-aws/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OllamaEmbeddings`](/oss/integrations/embeddings/ollama) | <span data-sort-value="2000000"><a href="https://pypi.org/project/langchain-ollama/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-ollama/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BGE on Hugging Face`](/oss/integrations/embeddings/bge_huggingface) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-huggingface/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-huggingface/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Hugging Face`](/oss/integrations/embeddings/huggingfacehub) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-huggingface/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-huggingface/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`HuggingFaceEmbeddings (Sentence Transformers)`](/oss/integrations/embeddings/sentence_transformers) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-huggingface/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-huggingface/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Instructor embeddings on Hugging Face`](/oss/integrations/embeddings/instruct_embeddings) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-huggingface/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-huggingface/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`MistralAIEmbeddings`](/oss/integrations/embeddings/mistralai) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-mistralai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-mistralai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Text embeddings inference`](/oss/integrations/embeddings/text_embeddings_inference) | <span data-sort-value="1000000"><a href="https://pypi.org/project/langchain-huggingface/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-huggingface/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`FireworksEmbeddings`](/oss/integrations/embeddings/fireworks) | <span data-sort-value="625000"><a href="https://pypi.org/project/langchain-fireworks/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-fireworks/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`CohereEmbeddings`](/oss/integrations/embeddings/cohere) | <span data-sort-value="592000"><a href="https://pypi.org/project/langchain-cohere/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cohere/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`NVIDIAEmbeddings`](/oss/integrations/embeddings/nvidia_ai_endpoints) | <span data-sort-value="573000"><a href="https://pypi.org/project/langchain-nvidia-ai-endpoints/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-nvidia-ai-endpoints/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DatabricksEmbeddings`](/oss/integrations/embeddings/databricks) | <span data-sort-value="544000"><a href="https://pypi.org/project/databricks-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/databricks-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Pinecone`](/oss/integrations/embeddings/pinecone) | <span data-sort-value="462000"><a href="https://pypi.org/project/langchain-pinecone/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-pinecone/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`WatsonxEmbeddings`](/oss/integrations/embeddings/ibm_watsonx) | <span data-sort-value="354000"><a href="https://pypi.org/project/langchain-ibm/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-ibm/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PerplexityEmbeddings`](/oss/integrations/embeddings/perplexity) | <span data-sort-value="303000"><a href="https://pypi.org/project/langchain-perplexity/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-perplexity/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Oracle AI vector search generate`](/oss/integrations/embeddings/oracleai) | <span data-sort-value="195000"><a href="https://pypi.org/project/langchain-oracledb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oracledb/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Elasticsearch`](/oss/integrations/embeddings/elasticsearch) | <span data-sort-value="144000"><a href="https://pypi.org/project/langchain-elasticsearch/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-elasticsearch/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Voyage AI`](/oss/integrations/embeddings/voyageai) | <span data-sort-value="134000"><a href="https://pypi.org/project/langchain-voyageai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-voyageai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BasetenEmbeddings`](/oss/integrations/embeddings/baseten) | <span data-sort-value="90000"><a href="https://pypi.org/project/langchain-baseten/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-baseten/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`TogetherEmbeddings`](/oss/integrations/embeddings/together) | <span data-sort-value="80000"><a href="https://pypi.org/project/langchain-together/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-together/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OCIGenAIEmbeddings`](/oss/integrations/embeddings/oci_generative_ai) | <span data-sort-value="64000"><a href="https://pypi.org/project/langchain-oci/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-oci/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`UpstageEmbeddings`](/oss/integrations/embeddings/upstage) | <span data-sort-value="29000"><a href="https://pypi.org/project/langchain-upstage/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-upstage/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SambanovaEmbeddings`](/oss/integrations/embeddings/sambanova) | <span data-sort-value="28000"><a href="https://pypi.org/project/langchain-sambanova/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-sambanova/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Cloudflare workers AI`](https://developers.cloudflare.com/ai/models/#text-embeddings) | <span data-sort-value="22000"><a href="https://pypi.org/project/langchain-cloudflare/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cloudflare/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Naver`](https://guide.ncloud-docs.com/docs/clovastudio-dev-langchain) | <span data-sort-value="17000"><a href="https://pypi.org/project/langchain-naver/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-naver/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`NomicEmbeddings`](https://atlas.nomic.ai/) | <span data-sort-value="6000"><a href="https://pypi.org/project/langchain-nomic/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-nomic/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Nebius`](https://docs.tokenfactory.nebius.com/quickstart) | <span data-sort-value="5000"><a href="https://pypi.org/project/langchain-nebius/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-nebius/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpensolrEmbeddings`](https://opensolr.com/langchain) | <span data-sort-value="2000"><a href="https://pypi.org/project/langchain-opensolr/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opensolr/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`EmpirioLabsEmbeddings`](https://docs.empiriolabs.ai) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-empiriolabs/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-empiriolabs/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SingleStoreEmbeddings`](https://docs.singlestore.com/cloud/ai/ai-ml-functions/ai-functions/#embed-text) | <span data-sort-value="1000"><a href="https://pypi.org/project/langchain-singlestore/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-singlestore/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Localai`](https://localai.io/features/embeddings/index.html) | <span data-sort-value="624"><a href="https://pypi.org/project/langchain-localai/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-localai/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PredictionGuardEmbeddings`](https://docs.predictionguard.com/api-reference/api-reference/embeddings) | <span data-sort-value="575"><a href="https://pypi.org/project/langchain-predictionguard/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-predictionguard/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AimlapiEmbeddings`](https://docs.aimlapi.com/) | <span data-sort-value="519"><a href="https://pypi.org/project/langchain-aimlapi/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-aimlapi/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DoublewordEmbeddings`](https://docs.doubleword.ai/inference-api/intro-to-doubleword-inference) | <span data-sort-value="432"><a href="https://pypi.org/project/langchain-doubleword/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-doubleword/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Modelscope`](https://www.modelscope.cn/docs/sdk/pipelines) | <span data-sort-value="391"><a href="https://pypi.org/project/langchain-modelscope-integration/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-modelscope-integration/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BrainiallEmbeddings`](https://app.brainiall.com/docs) | <span data-sort-value="367"><a href="https://pypi.org/project/langchain-brainiall/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-brainiall/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PolarDBPGEmbeddings`](https://github.com/polardb/langchain-polardb-pg) | <span data-sort-value="339"><a href="https://pypi.org/project/langchain-polardb-pg/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-polardb-pg/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ForgeEmbeddings`](https://voxell.ai/forge) | <span data-sort-value="331"><a href="https://pypi.org/project/langchain-voxell/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-voxell/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`TelnyxEmbeddings`](https://developers.telnyx.com/docs/inference/models) | <span data-sort-value="262"><a href="https://pypi.org/project/langchain-telnyx/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-telnyx/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`GreenNodeEmbeddings`](https://greennode.ai/) | <span data-sort-value="260"><a href="https://pypi.org/project/langchain-greennode/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-greennode/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ANEEmbeddings`](https://github.com/sbryngelson/langchain-aneforge) | <span data-sort-value="256"><a href="https://pypi.org/project/langchain-aneforge/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-aneforge/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`KeiroEmbeddings`](https://github.com/Keirolabs-API/langchain-keiro) | <span data-sort-value="250"><a href="https://pypi.org/project/langchain-keiro/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-keiro/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Lindorm`](https://help.aliyun.com/en/lindorm/product-overview/product-introduction-overview) | <span data-sort-value="247"><a href="https://pypi.org/project/langchain-lindorm-integration/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-lindorm-integration/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Netmind`](https://github.com/protagolabs/langchain-netmind) | <span data-sort-value="238"><a href="https://pypi.org/project/langchain-netmind/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-netmind/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Isaacus`](https://isaacus.com/docs) | <span data-sort-value="236"><a href="https://pypi.org/project/langchain-isaacus/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-isaacus/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`LlamayEmbeddings`](https://github.com/kosa8ai/langchain-llamay#readme) | <span data-sort-value="-1">N/A</span> |
