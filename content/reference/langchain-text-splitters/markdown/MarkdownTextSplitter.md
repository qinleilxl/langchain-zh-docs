---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownTextSplitter"
title: "MarkdownTextSplitter"
kind: "class"
descriptionZh: "尝试沿 Markdown 标题边界切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.MarkdownTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

尝试沿 Markdown 标题边界切分文本。

使用 Markdown 专用分隔符切分文本；此类与按标题提取元数据的 `MarkdownHeaderTextSplitter` 用途不同。

## 签名 {#signature}

~~~python
class MarkdownTextSplitter(RecursiveCharacterTextSplitter): ...
~~~

## 继承 {#extends}

- [`RecursiveCharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, **kwargs: Any) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-RecursiveCharacterTextSplitter-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/split_text)：按预设的分隔符将输入切分为较小的文本块。
- <span id="inherited-RecursiveCharacterTextSplitter-from_language-1"></span>[`from_language()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/from_language)：创建适用于指定语言的切分器实例。
- <span id="inherited-RecursiveCharacterTextSplitter-get_separators_for_language-2"></span>[`get_separators_for_language()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/get_separators_for_language)：取得指定语言的分隔符列表。
- <span id="inherited-TextSplitter-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_text)：将输入文本切分为多个文本块。
- <span id="inherited-TextSplitter-create_documents-1"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="inherited-TextSplitter-split_documents-2"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents)：将文档切分成更小的文档。
- <span id="inherited-TextSplitter-from_huggingface_tokenizer-3"></span>[`from_huggingface_tokenizer()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer)：用 Hugging Face 分词器计算文本长度，并创建切分器。
- <span id="inherited-TextSplitter-from_tiktoken_encoder-4"></span>[`from_tiktoken_encoder()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_tiktoken_encoder)：创建使用 `tiktoken` 编码器计算文本长度的切分器。
- <span id="inherited-TextSplitter-transform_documents-5"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents)：将一组文档转换为切分后的文档。
- <span id="inherited-BaseDocumentTransformer-transform_documents-0"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/transform_documents)
- <span id="inherited-BaseDocumentTransformer-atransform_documents-1"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 相关指南 {#related-docs}

- [ChatAnthropic 集成](https://docs.langchain.com/oss/python/integrations/chat/anthropic)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L14)
