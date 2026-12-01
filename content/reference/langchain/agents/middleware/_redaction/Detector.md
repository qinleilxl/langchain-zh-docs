---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/Detector"
title: "Detector"
qualifiedName: "langchain.agents.middleware._redaction.Detector"
descriptionZh: "定位敏感值的检测器所用的可调用类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L46"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

定位敏感值的检测器所用的可调用类型。

## 签名 {#signature}

```python
Detector = Callable[[str], list[PIIMatch]]
```
