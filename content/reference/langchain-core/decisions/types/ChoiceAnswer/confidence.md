---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer/confidence"
title: "confidence"
qualifiedName: "langchain_core.decisions.types.ChoiceAnswer.confidence"
descriptionZh: "对选中标签的置信度，取值范围为 0 到 1。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L268"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

对选中标签的置信度，取值范围为 `0` 到 `1`。

置信度的计算方式见各提供方的文档。应根据自动判断出错可能带来的后果选择阈值。

## 签名 {#signature}

~~~python
confidence: float = Field(ge=0.0, le=1.0)
~~~
