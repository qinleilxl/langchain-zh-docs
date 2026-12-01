---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/BUILTIN_DETECTORS"
title: "BUILTIN_DETECTORS"
qualifiedName: "langchain.agents.middleware._redaction.BUILTIN_DETECTORS"
descriptionZh: "按类型名称索引的内置检测器注册表。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L209"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按类型名称索引的内置检测器注册表。

## 签名 {#signature}

```python
BUILTIN_DETECTORS: dict[str, Detector] = {'email': detect_email, 'credit_card': detect_credit_card, 'ip': detect_ip, 'mac_address': detect_mac_address, 'url': detect_url}
```
