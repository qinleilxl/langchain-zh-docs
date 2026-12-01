---
source: "https://reference.langchain.com/python/langchain-text-splitters/jsx/JSFrameworkTextSplitter"
title: "JSFrameworkTextSplitter"
kind: "class"
descriptionZh: "切分 React（JSX）、Vue 和 Svelte 代码。"
status: "translated"
qualifiedName: "langchain_text_splitters.jsx.JSFrameworkTextSplitter"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/jsx.py#L11"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

切分 React（JSX）、Vue 和 Svelte 代码。

此类扩展了 `RecursiveCharacterTextSplitter`，对 React（JSX）、Vue 和 Svelte 代码采用以下处理：

1. 从文本中识别并提取自定义组件的标签。
2. 将这些标签和标准 JavaScript 语法元素一起用作分隔符。

切分时可以使用以下边界：

- 自定义组件标签（如 `<Component`、`<div`）。
- JavaScript 语法元素（如 `function`、`const` 和 `if`）。
- 标准的换行切分规则。

因此，文本块可以在 React、Vue 和 Svelte 组件代码的自然边界处分开。

## 签名 {#signature}

~~~python
class JSFrameworkTextSplitter(RecursiveCharacterTextSplitter): ...
~~~

## 继承 {#extends}

- [`RecursiveCharacterTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    separators: list[str] | None=None,
    chunk_size: int=2000,
    chunk_overlap: int=0,
    **kwargs: Any,
) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="separators"></span>`separators` | `list[str] \| None` | 否 | 可选的自定义分隔符列表。默认：`None`。 |
| <span id="chunk_size"></span>`chunk_size` | `int` | 否 | 返回的文本块的最大长度。默认：`2000`。 |
| <span id="chunk_overlap"></span>`chunk_overlap` | `int` | 否 | 相邻文本块之间重叠的字符数。默认：`0`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给父类的其他关键字参数。 |

## 继承的成员 {#inherited-members}

- <span id="inherited-RecursiveCharacterTextSplitter-from_language-0"></span>[`from_language()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/from_language)：创建适用于指定语言的切分器实例。
- <span id="inherited-RecursiveCharacterTextSplitter-get_separators_for_language-1"></span>[`get_separators_for_language()`](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter/get_separators_for_language)：取得指定语言的分隔符列表。
- <span id="inherited-TextSplitter-create_documents-0"></span>[`create_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/create_documents)：将一组文本转换为一组 `Document` 对象。
- <span id="inherited-TextSplitter-split_documents-1"></span>[`split_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/split_documents)：将文档切分成更小的文档。
- <span id="inherited-TextSplitter-from_huggingface_tokenizer-2"></span>[`from_huggingface_tokenizer()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer)：用 Hugging Face 分词器计算文本长度，并创建切分器。
- <span id="inherited-TextSplitter-from_tiktoken_encoder-3"></span>[`from_tiktoken_encoder()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_tiktoken_encoder)：创建使用 `tiktoken` 编码器计算文本长度的切分器。
- <span id="inherited-TextSplitter-transform_documents-4"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/transform_documents)：将一组文档转换为切分后的文档。
- <span id="inherited-BaseDocumentTransformer-transform_documents-0"></span>[`transform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/transform_documents)
- <span id="inherited-BaseDocumentTransformer-atransform_documents-1"></span>[`atransform_documents()`](https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents)

## 方法 {#methods}

- <span id="member-split_text-0"></span>[`split_text()`](https://reference.langchain.com/python/langchain-text-splitters/jsx/JSFrameworkTextSplitter/split_text)：按组件和 JavaScript 语法边界切分文本。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/jsx.py#L11)
