---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams"
title: "LangSmithRetrieverParams"
qualifiedName: "langchain_core.retrievers.LangSmithRetrieverParams"
descriptionZh: "用于 LangSmith 跟踪的参数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/retrievers.py#L39"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于 LangSmith 跟踪的参数。

## 签名 {#signature}

```python
LangSmithRetrieverParams()
```

## 继承关系 {#extends}

- `TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
class LangSmithRetrieverParams(TypedDict, total=False):
    ls_retriever_name: str
    ls_vector_store_provider: str | None
    ls_embedding_provider: str | None
    ls_embedding_model: str | None
```

| 名称 | 类型 |
| ------ | ------ |
| `ls_retriever_name` | `str` |
| `ls_vector_store_provider` | `str \| None` |
| `ls_embedding_provider` | `str \| None` |
| `ls_embedding_model` | `str \| None` |

此 `TypedDict` 使用 `total=False`，四个键均可省略。`ls_retriever_name` 若提供必须是字符串，其余三个键可显式设为 `None`。

## 属性 {#properties}

- <span id="member-ls_retriever_name-0"></span>[`ls_retriever_name`](https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams/ls_retriever_name)：用于跟踪的检索器名称。
- <span id="member-ls_vector_store_provider-1"></span>[`ls_vector_store_provider`](https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams/ls_vector_store_provider)：用于跟踪的向量存储提供方。
- <span id="member-ls_embedding_provider-2"></span>[`ls_embedding_provider`](https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams/ls_embedding_provider)：用于跟踪的嵌入服务提供方。
- <span id="member-ls_embedding_model-3"></span>[`ls_embedding_model`](https://reference.langchain.com/python/langchain-core/retrievers/LangSmithRetrieverParams/ls_embedding_model)：用于跟踪的嵌入模型名称。
