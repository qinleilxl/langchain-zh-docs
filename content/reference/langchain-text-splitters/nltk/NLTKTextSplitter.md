---
source: "https://reference.langchain.com/python/langchain-text-splitters/nltk/NLTKTextSplitter"
title: "NLTKTextSplitter"
kind: "class"
descriptionZh: "使用 NLTK 切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.nltk.NLTKTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/nltk.py#L15"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用 NLTK 切分文本。

启用 `use_span_tokenize` 时，`separator` 必须是空字符串。默认使用英语模型进行断句。

## 签名 {#signature}

~~~python
class NLTKTextSplitter(TextSplitter): ...
~~~

## 继承 {#extends}

- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    separator: str='\n\n',
    language: str='english',
    *,
    use_span_tokenize: bool=False,
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="separator"></span>`separator` | `str` | 否 | 用于合并切分结果的分隔符。默认：`'\n\n'`。 |
| <span id="language"></span>`language` | `str` | 否 | 要使用的语言。默认：`'english'`。 |
| <span id="use_span_tokenize"></span>`use_span_tokenize` | `bool` | 否 | 是否使用 `span_tokenize` 代替 `sent_tokenize`。默认：`False`。 |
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

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/nltk/NLTKTextSplitter/split_text)：使用配置好的 NLTK 分句器处理输入，再按切分配置合并成文本块。

## 相关指南 {#related-docs}

- [按 token 切分文本](https://docs.langchain.com/oss/integrations/splitters/split_by_token)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/nltk.py#L15)
