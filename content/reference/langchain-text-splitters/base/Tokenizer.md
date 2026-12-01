---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer"
title: "Tokenizer"
kind: "class"
descriptionZh: "存放分词器配置的数据类。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.Tokenizer"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L481"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

存放分词器配置的数据类。

该数据类为 `split_text_on_tokens()` 提供编码、解码及分块规则。字段不可重新赋值。

## 签名 {#signature}

~~~python
class Tokenizer: ...
~~~

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(self, chunk_overlap: int, tokens_per_chunk: int, decode: Callable[[list[int]], str], encode: Callable[[str], list[int]]) -> None: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `chunk_overlap` | `int` | 是 | 相邻文本块之间重叠的 token 数。 |
| `tokens_per_chunk` | `int` | 是 | 单个文本块包含的最大 token 数。 |
| `decode` | `Callable[[list[int]], str]` | 是 | 将 token ID 列表解码成文本的函数。 |
| `encode` | `Callable[[str], list[int]]` | 是 | 将文本编码成 token ID 列表的函数。 |

## 字段 {#properties}

- <span id="member-chunk_overlap-0"></span>[`chunk_overlap`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer/chunk_overlap)：相邻文本块之间重叠的 token 数。
- <span id="member-tokens_per_chunk-1"></span>[`tokens_per_chunk`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer/tokens_per_chunk)：每个文本块最多包含的 token 数。
- <span id="member-decode-2"></span>[`decode`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer/decode)：将 token ID 列表解码为字符串的函数。
- <span id="member-encode-3"></span>[`encode`](https://reference.langchain.com/python/langchain-text-splitters/base/Tokenizer/encode)：将字符串编码为 token ID 列表的函数。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L481)
