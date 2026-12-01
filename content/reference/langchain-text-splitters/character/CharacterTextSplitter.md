---
source: "https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter"
title: "CharacterTextSplitter"
kind: "class"
descriptionZh: "使用指定分隔符切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.character.CharacterTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L13"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用指定分隔符切分文本。

`separator` 默认是两个换行符；设为 `is_separator_regex=True` 时按正则表达式解释分隔符。其他关键字参数传给 `TextSplitter`。

## 签名 {#signature}

~~~python
class CharacterTextSplitter(TextSplitter): ...
~~~

## 继承 {#extends}

- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    separator: str='\n\n',
    is_separator_regex: bool=False,
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `separator` | `str` | 否 | 用于切分文本的分隔符。默认：`'\n\n'`。 |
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

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter/split_text)：将文本切分为若干块；如果分隔表达式使用零宽断言，不会额外插入分隔符。

## 相关指南 {#related-docs}

- [Azure AI Search 集成](https://docs.langchain.com/oss/python/integrations/retrievers/azure_ai_search)
- [Azure AI Search 集成](https://docs.langchain.com/oss/python/integrations/vectorstores/azuresearch)
- [Azure Cosmos DB for MongoDB vCore 集成](https://docs.langchain.com/oss/python/integrations/vectorstores/azure_cosmos_db_mongo_vcore)
- [CrateDB 集成](https://docs.langchain.com/oss/python/integrations/providers/cratedb)
- [Google Memorystore for Redis 集成](https://docs.langchain.com/oss/python/integrations/vectorstores/google_memorystore_redis)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/character.py#L13)
