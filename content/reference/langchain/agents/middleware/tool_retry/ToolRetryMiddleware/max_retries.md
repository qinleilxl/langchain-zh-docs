---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware/max_retries"
title: "max_retries"
qualifiedName: "langchain.agents.middleware.tool_retry.ToolRetryMiddleware.max_retries"
descriptionZh: "首次工具调用失败后允许的最大重试次数，默认 `2`。设为 `0` 表示只尝试首次调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py#L213"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

首次工具调用失败后允许的最大重试次数，默认 `2`。设为 `0` 表示只尝试首次调用。

## 签名 {#signature}

```python
self.max_retries = max_retries
```
