---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer/noul"
title: "noul"
qualifiedName: "langchain_core.decisions.types.NoulAnswer.noul"
descriptionZh: "肯定答案的概率，取值范围为 0 到 1，包含端点。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L248"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

肯定答案的概率，取值范围为 `0` 到 `1`，包含端点。

## 签名 {#signature}

~~~python
noul: float = Field(ge=0.0, le=1.0)
~~~
