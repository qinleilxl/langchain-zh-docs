---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError/matches"
title: "matches"
qualifiedName: "langchain.agents.middleware._redaction.PIIDetectionError.matches"
descriptionZh: "触发异常的个人身份信息匹配项列表。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L40"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

触发异常的个人身份信息匹配项列表。

## 签名 {#signature}

```python
self.matches = list(matches)
```

**说明：** 匹配项包含未经脱敏的原始值。记录异常详情或向外传递匹配项时，应避免泄露这些值。
