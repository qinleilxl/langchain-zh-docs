---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/cross_encoders/BaseCrossEncoder/score"
title: "score"
qualifiedName: "langchain_core.cross_encoders.BaseCrossEncoder.score"
descriptionZh: "为每对文本计算相似度分数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/cross_encoders.py#L9"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为每对文本计算相似度分数。

## 签名 {#signature}

~~~python
score(
    self,
    text_pairs: list[tuple[str, str]],
) -> list[float]
~~~

这是抽象方法，由具体的交叉编码器实现。

## 参数 {#parameters}

- `text_pairs`（`list[tuple[str, str]]`）：文本对列表；每个元组包含两段字符串。

## 返回值 {#returns}

`list[float]`：各文本对的相似度分数。
