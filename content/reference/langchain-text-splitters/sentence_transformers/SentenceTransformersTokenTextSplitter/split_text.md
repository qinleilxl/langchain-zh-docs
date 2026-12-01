---
source: "https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "按 token 将输入文本切分成较小的文本块。"
status: "translated"
qualifiedName: "langchain_text_splitters.sentence_transformers.SentenceTransformersTokenTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/sentence_transformers.py#L84"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

按 token 将输入文本切分成较小的文本块。

该方法调用私有的 `_encode` 对输入编码，再移除编码序列首尾的起止 token ID，最后以字符串列表返回处理后的片段。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分的输入文本。 |

## 返回值 {#returns}

`list[str]`

对输入文本编码和处理后得到的字符串片段列表。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/sentence_transformers.py#L84)
