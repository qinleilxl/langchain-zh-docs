---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware/jitter"
title: "jitter"
qualifiedName: "langchain.agents.middleware.tool_retry.ToolRetryMiddleware.jitter"
descriptionZh: "是否为工具重试的等待时间加入 ±25% 的随机抖动，默认启用。抖动在应用等待上限后计算。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py#L228"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

是否为工具重试的等待时间加入 ±25% 的随机抖动，默认启用。抖动在应用等待上限后计算。

## 签名 {#signature}

```python
self.jitter = jitter
```
