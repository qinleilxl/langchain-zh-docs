---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/split_text_on_tokens"
title: "split_text_on_tokens"
kind: "function"
descriptionZh: "使用分词器切分输入文本，返回文本块。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.split_text_on_tokens"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L498"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

使用分词器切分输入文本，返回文本块。

`tokens_per_chunk` 必须大于 `chunk_overlap`，。有效配置下，编码结果为空时返回空列表。

## 签名 {#signature}

~~~python
def split_text_on_tokens(*, text: str, tokenizer: Tokenizer) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分的输入文本。 |
| <span id="tokenizer"></span>`tokenizer` | `Tokenizer` | 是 | 切分时使用的分词器。 |

## 返回值 {#returns}

`list[str]`

切分后的文本块列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L498)
