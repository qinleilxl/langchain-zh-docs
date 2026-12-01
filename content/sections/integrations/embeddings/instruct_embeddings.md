---
title: "Instructor embeddings on Hugging Face integration"
titleZh: "Hugging Face 上的 Instructor 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/instruct_embeddings"
status: "translated"
descriptionZh: "通过 LangChain Python 使用 Hugging Face 上的 Instructor 类嵌入模型。"
integration:
  name: Instructor embeddings on Hugging Face
  pypi: langchain-huggingface
---

# Hugging Face 上的 Instructor 嵌入集成

> `hkunlp/instructor-*` 系列最早引入了经过指令微调的句子嵌入。虽然这类模型大多已被较新的指令感知模型取代，但原始模型仍可从 Hugging Face 获取，也可以通过旧版 `HuggingFaceInstructEmbeddings` 类使用。

新项目建议使用 [`langchain-huggingface`](/oss/integrations/embeddings/sentence_transformers) 中的 `HuggingFaceEmbeddings`，搭配 `intfloat/e5-large-v2`、`Qwen/Qwen3-Embedding-0.6B` 或 `BAAI/bge-m3` 等较新的、支持指令的模型。通过 `encode_kwargs` 传入文档提示词，通过 `query_encode_kwargs` 传入查询提示词：

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="intfloat/e5-large-v2",
    encode_kwargs={"prompt": "passage: "},
    query_encode_kwargs={"prompt": "query: "},
)
```

## 使用旧版 Instructor 集成 {#legacy-instructor-usage}

```shell
pip install -qU langchain-community InstructorEmbedding sentence-transformers
```

> [!WARNING]
> `langchain-community` 包已不再维护。从 `langchain_community` 导入模块的示例可能已过时或无法运行，请谨慎使用。

```python
from langchain_community.embeddings import HuggingFaceInstructEmbeddings

embeddings = HuggingFaceInstructEmbeddings(
    query_instruction="Represent the query for retrieval: "
)

query_result = embeddings.embed_query("This is a test document.")
```
