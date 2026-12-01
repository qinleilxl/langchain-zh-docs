---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware/backoff_factor"
title: "backoff_factor"
qualifiedName: "langchain.agents.middleware.tool_retry.ToolRetryMiddleware.backoff_factor"
descriptionZh: "工具重试的指数退避倍率，默认 `2.0`。设置为 `0.0` 可固定使用初始等待时间，再应用上限和抖动。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py#L225"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

工具重试的指数退避倍率，默认 `2.0`。设置为 `0.0` 可固定使用初始等待时间，再应用上限和抖动。

## 签名 {#signature}

```python
self.backoff_factor = backoff_factor
```
