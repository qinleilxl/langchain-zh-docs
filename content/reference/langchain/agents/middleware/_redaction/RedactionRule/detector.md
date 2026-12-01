---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule/detector"
title: "detector"
qualifiedName: "langchain.agents.middleware._redaction.RedactionRule.detector"
descriptionZh: "可选的自定义检测函数或正则表达式。为 `None` 时，根据 `pii_type` 查找内置检测器。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L403"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可选的自定义检测函数或正则表达式。为 `None` 时，根据 `pii_type` 查找内置检测器。

## 签名 {#signature}

```python
detector: Detector | str | None = None
```
