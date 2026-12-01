---
source: "https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter"
title: "SentenceTransformersTokenTextSplitter"
kind: "class"
descriptionZh: "使用句子模型的分词器按 token 切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.sentence_transformers.SentenceTransformersTokenTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/sentence_transformers.py#L13"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用句子模型的分词器按 token 切分文本。

此类依赖 `sentence-transformers`。如果给定的每块 token 上限超过模型最大序列长度，构造时引发 `ValueError`；如果每块 token 数不大于重叠量，调用 `split_text()` 时引发 `ValueError`。

## 签名 {#signature}

~~~python
class SentenceTransformersTokenTextSplitter(TextSplitter): ...
~~~

## 继承 {#extends}

- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    chunk_overlap: int=50,
    model_name: str='sentence-transformers/all-mpnet-base-v2',
    tokens_per_chunk: int | None=None,
    model_kwargs: dict[str, Any] | None=None,
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="chunk_overlap"></span>`chunk_overlap` | `int` | 否 | 相邻文本块之间重叠的 token 数。默认：`50`。 |
| <span id="model_name"></span>`model_name` | `str` | 否 | 要使用的 Sentence Transformers 模型名称。默认：`'sentence-transformers/all-mpnet-base-v2'`。 |
| <span id="tokens_per_chunk"></span>`tokens_per_chunk` | `int \| None` | 否 | 每块的 token 数。为 `None` 时，使用模型允许的最大 token 数。默认：`None`。 |
| <span id="model_kwargs"></span>`model_kwargs` | `dict[str, Any] \| None` | 否 | 用于初始化模型的其他参数。可传入 `sentence_transformers.SentenceTransformer` 接受的参数。默认：`None`。 |
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-TextSplitter-create_documents-0"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="inherited-TextSplitter-split_documents-1"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents)：将文档切分成更小的文档。
- <span id="inherited-TextSplitter-from_huggingface_tokenizer-2"></span>[`from_huggingface_tokenizer()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer)：用 Hugging Face 分词器计算文本长度，并创建切分器。
- <span id="inherited-TextSplitter-from_tiktoken_encoder-3"></span>[`from_tiktoken_encoder()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_tiktoken_encoder)：创建使用 `tiktoken` 编码器计算文本长度的切分器。
- <span id="inherited-TextSplitter-transform_documents-4"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents)：将一组文档转换为切分后的文档。
- <span id="inherited-BaseDocumentTransformer-transform_documents-0"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/transform_documents)
- <span id="inherited-BaseDocumentTransformer-atransform_documents-1"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 字段 {#properties}

- <span id="member-model_name-0"></span>[`model_name`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter/model_name)：切分器加载的 Sentence Transformers 模型名称。
- <span id="member-tokenizer-1"></span>[`tokenizer`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter/tokenizer)：所加载 Sentence Transformers 模型提供的分词器。

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter/split_text)：按 token 将输入文本切分成较小的文本块。
- <span id="member-count_tokens-1"></span>[`count_tokens()`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter/count_tokens)：计算给定文本的 token 数。

## 相关指南 {#related-docs}

- [按 token 切分文本](https://docs.langchain.com/oss/integrations/splitters/split_by_token)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/sentence_transformers.py#L13)
