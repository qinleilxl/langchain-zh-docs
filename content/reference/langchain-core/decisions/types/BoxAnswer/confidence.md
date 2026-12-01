---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer/confidence"
title: "confidence"
qualifiedName: "langchain_core.decisions.types.BoxAnswer.confidence"
descriptionZh: "对定位结果的置信度，取值范围为 0 到 1；提供方未报告时为 None。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L324"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

对定位结果的置信度，取值范围为 `0` 到 `1`；提供方未报告时为 `None`。

## 签名 {#signature}

~~~python
confidence: float | None = Field(default=None, ge=0.0, le=1.0)
~~~
