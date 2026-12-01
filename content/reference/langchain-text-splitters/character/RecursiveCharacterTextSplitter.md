---
source: "https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter"
title: "RecursiveCharacterTextSplitter"
kind: "class"
descriptionZh: "按不同分隔符递归切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.character.RecursiveCharacterTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L91"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按不同分隔符递归切分文本。

依次尝试不同分隔符，对仍过长的文本逐级细分。

默认按段落换行、单个换行、空格和单字符的顺序尝试切分。可传入 `separators` 调整顺序，或传入 `is_separator_regex=True` 使用正则表达式。其他关键字参数传给 `TextSplitter`。

## 签名 {#signature}

~~~python
class RecursiveCharacterTextSplitter(TextSplitter): ...
~~~

## 继承 {#extends}

- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    separators: list[str] | None=None,
    keep_separator: bool | Literal['start', 'end']=True,
    is_separator_regex: bool=False,
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `separators` | `list[str] \| None` | 否 | 按尝试顺序排列的分隔符。为 `None` 时使用默认顺序。默认：`None`。 |
| `keep_separator` | `bool \| Literal['start', 'end']` | 否 | 是否保留分隔符以及保留在哪一端。`True` 等同于 `'start'`。默认：`True`。 |
| `is_separator_regex` | `bool` | 否 | 是否将分隔符解释为正则表达式。默认：`False`。 |
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-TextSplitter-create_documents-0"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="inherited-TextSplitter-split_documents-1"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents)：将文档切分成更小的文档。
- <span id="inherited-TextSplitter-from_huggingface_tokenizer-2"></span>[`from_huggingface_tokenizer()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer)：用 Hugging Face 分词器计算文本长度，并创建切分器。
- <span id="inherited-TextSplitter-from_tiktoken_encoder-3"></span>[`from_tiktoken_encoder()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_tiktoken_encoder)：创建使用 `tiktoken` 编码器计算文本长度的切分器。
- <span id="inherited-TextSplitter-transform_documents-4"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents)：将一组文档转换为切分后的文档。
- <span id="inherited-BaseDocumentTransformer-transform_documents-0"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/transform_documents)
- <span id="inherited-BaseDocumentTransformer-atransform_documents-1"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/split_text)：按预设的分隔符将输入切分为较小的文本块。
- <span id="member-from_language-1"></span>[`from_language()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/from_language)：创建适用于指定语言的切分器实例。
- <span id="member-get_separators_for_language-2"></span>[`get_separators_for_language()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/get_separators_for_language)：取得指定语言的分隔符列表。

## 相关指南 {#related-docs}

- [用 LangChain 构建语义搜索引擎](https://docs.langchain.com/oss/python/langchain/knowledge-base)
- [Azure Cosmos DB for NoSQL 集成](https://docs.langchain.com/oss/python/integrations/vectorstores/azure_cosmos_db_no_sql)
- [Cohere 重排序集成](https://docs.langchain.com/oss/python/integrations/retrievers/cohere-reranker)
- [交叉编码器重排序集成](https://docs.langchain.com/oss/python/integrations/document_transformers/cross_encoder_reranker)
- [Gemini Enterprise Agent Platform 重排序集成](https://docs.langchain.com/oss/python/integrations/document_transformers/google_cloud_vertexai_rerank)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L91)
