---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter"
title: "TextSplitter"
kind: "class"
descriptionZh: "将文本切分为多个文本块的接口。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

将文本切分为多个文本块的接口。

这是一个抽象基类。子类必须实现 `split_text()`。使用 `split_documents()` 处理已有的 `Document`，或使用 `create_documents()` 处理文本列表。

## 签名 {#signature}

~~~python
class TextSplitter(BaseDocumentTransformer, ABC): ...
~~~

## 继承 {#extends}

- [`BaseDocumentTransformer`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer)
- `ABC`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    chunk_size: int=4000,
    chunk_overlap: int=200,
    length_function: Callable[[str], int]=len,
    keep_separator: bool | Literal['start', 'end']=False,
    add_start_index: bool=False,
    strip_whitespace: bool=True,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="chunk_size"></span>`chunk_size` | `int` | 否 | 返回的文本块的最大长度。默认：`4000`。 |
| <span id="chunk_overlap"></span>`chunk_overlap` | `int` | 否 | 相邻文本块之间重叠的字符数。默认：`200`。 |
| <span id="length_function"></span>`length_function` | `Callable[[str], int]` | 否 | 用于计算文本块长度的函数。默认：`len`。 |
| <span id="keep_separator"></span>`keep_separator` | `bool \| Literal['start', 'end']` | 否 | 是否保留分隔符，以及将其放在各文本块的哪一端；`True` 等同于 `'start'`。默认：`False`。 |
| <span id="add_start_index"></span>`add_start_index` | `bool` | 否 | 设为 `True` 时，将文本块的起始索引写入元数据。默认：`False`。 |
| <span id="strip_whitespace"></span>`strip_whitespace` | `bool` | 否 | 设为 `True` 时，去掉每个文本块首尾的空白字符。默认：`True`。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-BaseDocumentTransformer-atransform_documents-0"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_text)：将输入文本切分为多个文本块。
- <span id="member-create_documents-1"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="member-split_documents-2"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents)：将文档切分成更小的文档。
- <span id="member-from_huggingface_tokenizer-3"></span>[`from_huggingface_tokenizer()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer)：用 Hugging Face 分词器计算文本长度，并创建切分器。
- <span id="member-from_tiktoken_encoder-4"></span>[`from_tiktoken_encoder()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_tiktoken_encoder)：创建使用 `tiktoken` 编码器计算文本长度的切分器。
- <span id="member-transform_documents-5"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents)：将一组文档转换为切分后的文档。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L59)
