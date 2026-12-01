---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/strategy"
title: "strategy"
qualifiedName: "langchain.agents.middleware.pii.PIIMiddleware.strategy"
descriptionZh: "检测到 PII 时采用的处理策略，例如阻止、替换、部分遮盖或使用确定性哈希。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L657"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检测到 PII 时采用的处理策略，例如阻止、替换、部分遮盖或使用确定性哈希。

## 签名 {#signature}

```python
self.strategy = self._resolved_rule.strategy
```
