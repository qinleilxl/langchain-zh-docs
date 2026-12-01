---
source: "https://reference.langchain.com/python/langchain-text-splitters/spacy/SpacyTextSplitter"
title: "SpacyTextSplitter"
kind: "class"
descriptionZh: "使用 spaCy 切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.spacy.SpacyTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/spacy.py#L19"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用 spaCy 切分文本。

默认使用 spaCy 的 `en_core_web_sm` 模型，`max_length` 默认是 1,000,000 个字符，也就是模型接受的最长文本长度。处理大文件时可调高这个值。如果更看重速度，可以使用 `pipeline='sentencizer'`，但切分精度可能较低。

`strip_whitespace` 默认设为 `True`；设为 `False` 时，使用 spaCy 提供的带尾随空白的句子文本。

## 签名 {#signature}

~~~python
class SpacyTextSplitter(TextSplitter): ...
~~~

## 继承 {#extends}

- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    separator: str='\n\n',
    pipeline: str='en_core_web_sm',
    max_length: int=1000000,
    *,
    strip_whitespace: bool=True,
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `separator` | `str` | 否 | 用于合并句子的分隔符。默认：`'\n\n'`。 |
| `pipeline` | `str` | 否 | 要使用的 spaCy 模型名称；也可传入 `"sentencizer"` 使用基于规则的分句器。默认：`'en_core_web_sm'`。 |
| `max_length` | `int` | 否 | spaCy 模型允许的单次输入最大字符数。默认：`1000000`。 |
| `strip_whitespace` | `bool` | 否 | 是否忽略句子末尾的空白字符。默认：`True`。 |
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

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/spacy/SpacyTextSplitter/split_text)：用配置好的 spaCy 流水线识别句子，再按切分配置合并为文本块。

## 相关指南 {#related-docs}

- [按 token 切分文本](https://docs.langchain.com/oss/integrations/splitters/split_by_token)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/spacy.py#L19)
