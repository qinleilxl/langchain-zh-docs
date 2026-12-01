---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter"
title: "TokenTextSplitter"
kind: "class"
descriptionZh: "使用模型的分词器按 token 切分文本。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TokenTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L325"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用模型的分词器按 token 切分文本。

需要安装 `tiktoken`。可用 `encoding_name` 指定编码；设置 `model_name` 时，会按模型选择编码。

## 签名 {#signature}

~~~python
class TokenTextSplitter(TextSplitter): ...
~~~

## 继承 {#extends}

- [`TextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    encoding_name: str='gpt2',
    model_name: str | None=None,
    allowed_special: Literal['all'] | AbstractSet[str] | None=None,
    disallowed_special: Literal['all'] | Collection[str]='all',
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="encoding_name"></span>`encoding_name` | `str` | 否 | 要使用的 tiktoken 编码名称。默认：`'gpt2'`。 |
| <span id="model_name"></span>`model_name` | `str \| None` | 否 | 模型名称。指定后优先使用模型对应的编码，忽略 `encoding_name`。默认：`None`。 |
| <span id="allowed_special"></span>`allowed_special` | `Literal['all'] \| AbstractSet[str] \| None` | 否 | 编码时允许出现的特殊 token。默认：`None`。 |
| <span id="disallowed_special"></span>`disallowed_special` | `Literal['all'] \| Collection[str]` | 否 | 编码时禁止出现的特殊 token。默认：`'all'`。 |
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-TextSplitter-create_documents-0"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="inherited-TextSplitter-split_documents-1"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents)：将文档切分成更小的文档。
- <span id="inherited-TextSplitter-from_huggingface_tokenizer-2"></span>[`from_huggingface_tokenizer()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer)：用 Hugging Face 分词器计算文本长度，并创建切分器。
- <span id="inherited-TextSplitter-transform_documents-3"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents)：将一组文档转换为切分后的文档。
- <span id="inherited-BaseDocumentTransformer-transform_documents-0"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/transform_documents)
- <span id="inherited-BaseDocumentTransformer-atransform_documents-1"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 方法 {#methods}

- <span id="member-from_tiktoken_encoder-0"></span>[`from_tiktoken_encoder()`](https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter/from_tiktoken_encoder)：创建使用 `tiktoken` 编码器计算文本长度的切分器。
- <span id="member-split_text-1"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter/split_text)：先将输入编码成 token，再切分为较小的文本块。

## 相关指南 {#related-docs}

- [按 token 切分文本](https://docs.langchain.com/oss/integrations/splitters/split_by_token)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L325)
