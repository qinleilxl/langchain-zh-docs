---
title: "HuggingFaceEmbeddings (Sentence Transformers) integration"
titleZh: "HuggingFaceEmbeddings（Sentence Transformers）集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/sentence_transformers"
status: "translated"
descriptionZh: "使用 LangChain 接入 Sentence Transformers 嵌入模型。"
sidebarTitle: "HuggingFaceEmbeddings"
integration:
  name: HuggingFaceEmbeddings (Sentence Transformers)
  featured: true
  pypi: langchain-huggingface
---

# HuggingFaceEmbeddings（Sentence Transformers）集成

> [Sentence Transformers](https://sbert.net) 是一种广泛用于生成高质量文本和图像嵌入的 Python 框架。Hugging Face Hub 托管了数千个预训练的[嵌入模型](https://huggingface.co/models?library=sentence-transformers&pipeline_tag=feature-extraction)和[重排序模型](https://huggingface.co/models?pipeline_tag=text-ranking)。这些模型无需 API 密钥即可在本地运行，可通过 `HuggingFaceEmbeddings` 类调用。

## 配置 {#setup}

```shell
pip install -qU langchain-huggingface
```

`langchain-huggingface` 会将 `sentence-transformers` 作为依赖安装，后者又会安装 `transformers` 和 `torch`。

## 基本用法 {#basic-usage}

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-mpnet-base-v2")

query_embedding = embeddings.embed_query("What is a sentence embedding?")
doc_embeddings = embeddings.embed_documents(
    [
        "Sentence embeddings map text to dense vectors.",
        "LangChain provides a standard Embeddings interface.",
    ]
)
```

## 选择模型 {#choosing-a-model}

可以从 [MTEB 排行榜](https://huggingface.co/spaces/mteb/leaderboard)开始选型。以下模型各有侧重，适合作为起点：

| 模型 | 参数量 | 说明 |
|---|---|---|
| `sentence-transformers/all-mpnet-base-v2` | 110M | 经典轻量模型，适合 CPU，无需提示词 |
| `BAAI/bge-m3` | 570M | 支持多语言，一次推理就能生成稠密、稀疏和多向量嵌入 |
| `mixedbread-ai/mxbai-embed-large-v1` | 335M | 英语表现出色，支持 Matryoshka 截断 |
| `nomic-ai/modernbert-embed-base` | 149M | 上下文长度为 8192 个 token，采用较新的模型架构 |
| `lightonai/DenseOn` | 149M | 采用较新的模型架构，在同等参数量下表现出色 |
| `Qwen/Qwen3-Embedding-0.6B` | 595M | 支持多语言和指令，在 MTEB 上表现领先 |

更多选型考虑见[需要权衡的因素](/oss/integrations/embeddings#factors-to-weigh)。

## 归一化嵌入 {#normalize-embeddings}

使用余弦相似度训练的模型可受益于输出向量归一化。若向量存储使用余弦相似度，可在生成向量时进行归一化：

```python
embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-m3",
    encode_kwargs={"normalize_embeddings": True},
)
```

## 计算设备与吞吐量 {#device-and-throughput}

Sentence Transformers 会按 CUDA、MPS、CPU 的优先顺序自动选择可用设备，因此通常无需显式设置 `device=`。在 GPU 上可以调大 `batch_size`，提高 GPU 的利用率：

```python
embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-m3",
    encode_kwargs={"batch_size": 64, "normalize_embeddings": True},
)
```

要固定使用某个设备，可传入 `model_kwargs={"device": "cpu"}`（或指定 `"cuda:1"` 等）。使用多块 GPU 时，将 `multi_process` 设为 `True`。使用 Intel CPU 时，先安装 `optimum[ipex]`，再传入 `model_kwargs={"backend": "ipex"}`。

## 查询和文档的提示词 {#query-and-document-prompts}

有些模型（例如 `intfloat/e5-*`、`Qwen/Qwen3-Embedding-*` 和许多 `BAAI/bge-*` 模型）在训练时对查询和文档使用不同的提示词。请分别通过 `encode_kwargs` 和 `query_encode_kwargs` 传入相应的提示词：

```python
embeddings = HuggingFaceEmbeddings(
    model_name="intfloat/e5-large-v2",
    encode_kwargs={"prompt": "passage: "},
    query_encode_kwargs={"prompt": "query: "},
)
```

在建立索引和发起查询时使用正确的提示词，通常能明显改善检索质量。请查看 Hugging Face 上相应的模型卡片，确认推荐的提示词字符串。

## 部署到生产环境 {#deploy-for-production}

如需大规模提供 Sentence Transformers 模型服务，可使用 Hugging Face 的专用推理服务器 [Text Embeddings Inference（TEI）](/oss/integrations/embeddings/text_embeddings_inference)。它支持批处理和 GPU，并提供 OpenAI 兼容的 API。用 `OpenAIEmbeddings` 将 LangChain 连接到 TEI 部署，具体步骤见 [TEI 集成指南](/oss/integrations/embeddings/text_embeddings_inference)。

## 重排序 {#reranking}

同一生态还提供[交叉编码器重排序模型](https://huggingface.co/models?pipeline_tag=text-ranking)。如需在向量存储之上搭配本地重排序器，请参阅[交叉编码器重排序指南](/oss/integrations/document_transformers/cross_encoder_reranker)。

## 问题排查 {#troubleshooting}

如果没有安装 `accelerate` 包或无法导入该包，请运行：

```shell
pip install -qU accelerate
```
