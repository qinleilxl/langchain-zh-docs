---
source: "https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter/count_tokens"
title: "count_tokens"
kind: "method"
descriptionZh: "计算给定文本的 token 数。"
status: "translated"
qualifiedName: "langchain_text_splitters.sentence_transformers.SentenceTransformersTokenTextSplitter.count_tokens"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/sentence_transformers.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

计算给定文本的 token 数。

该方法调用私有的 `_encode` 方法对输入文本编码，再统计编码结果中的 token 总数。

## 签名 {#signature}

~~~python
def count_tokens(self, *, text: str) -> int: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 要统计 token 数的输入文本。 |

## 返回值 {#returns}

`int`

编码结果中的 token 数。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/sentence_transformers.py#L112)
