---
title: "BGE on Hugging Face integration"
titleZh: "Hugging Face 上的 BGE 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/bge_huggingface"
status: "translated"
descriptionZh: "通过 LangChain Python 使用 Hugging Face 上的 BGE 嵌入模型。"
integration:
  name: BGE on Hugging Face
  pypi: langchain-huggingface
---

# Hugging Face 上的 BGE 集成

> [Hugging Face 上的 BGE 模型](https://huggingface.co/BAAI)是[北京智源人工智能研究院（BAAI）](https://en.wikipedia.org/wiki/Beijing_Academy_of_Artificial_Intelligence)发布的一系列开源嵌入和重排序模型。BGE 是 2023 和 2024 年领先的开源嵌入模型系列之一。后来，[MTEB 排行榜](https://huggingface.co/spaces/mteb/leaderboard)上的新模型已在检索分数上超越 BGE，但 BGE（尤其是 `BAAI/bge-m3`）性能均衡，仍是多语言检索中常用的默认选择。

在 LangChain 中使用 BGE 模型时：

- `langchain-huggingface` 中的 `HuggingFaceEmbeddings` 是通用的 Sentence Transformers 类，覆盖所有 BGE 变体，**建议新项目使用**。

## `BAAI/bge-m3` 及更新的模型 {#baai/bge-m3-and-newer}

```shell
pip install -qU langchain-huggingface
```

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-m3",
    encode_kwargs={"normalize_embeddings": True},
)
```

`BAAI/bge-m3` 在训练时未使用查询提示词，因此无需额外配置。模型作者建议在使用余弦相似度时设置 `normalize_embeddings=True`。

## 快速使用 `BAAI/bge-*-en-v1.5` {#baai/bge-en-v1-5-quick-path}

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="BAAI/bge-large-en-v1.5",
    encode_kwargs={"normalize_embeddings": True},
    query_encode_kwargs={
        "prompt": "Represent this sentence for searching relevant passages: ",
        "normalize_embeddings": True,
    },
)
```

不同 BGE 变体使用的提示词不同。请查看 Hugging Face 上对应的模型卡片，确认具体字符串。

## 选择 BGE 模型 {#picking-a-bge-model}

| 模型 | 参数量 | 说明 |
|---|---|---|
| `BAAI/bge-small-en-v1.5` | 33M | 最小的英语模型，适合在 CPU 上运行 |
| `BAAI/bge-large-en-v1.5` | 335M | 英语表现更好，是常用的基线模型 |
| `BAAI/bge-m3` | 570M | 支持多语言，一个模型即可生成稠密、稀疏和多向量嵌入 |

如果需要重排序而非嵌入，请参阅[交叉编码器重排序指南](/oss/integrations/document_transformers/cross_encoder_reranker)中的 [`BAAI/bge-reranker-v2-m3`](https://huggingface.co/BAAI/bge-reranker-v2-m3)。

## 更多信息 {#more}

有关 GPU 配置、批大小、查询和文档提示词以及部署方式，请参阅 [Sentence Transformers 集成页](/oss/integrations/embeddings/sentence_transformers)。
