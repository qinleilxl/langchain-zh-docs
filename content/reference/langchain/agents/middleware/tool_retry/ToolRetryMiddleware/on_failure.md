---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware/on_failure"
title: "on_failure"
qualifiedName: "langchain.agents.middleware.tool_retry.ToolRetryMiddleware.on_failure"
descriptionZh: "重试次数用尽后的处理策略。默认 `'continue'`，返回带错误说明的 `ToolMessage`；`'error'` 重新抛出异常，也可传入自定义消息生成函数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py#L224"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

重试次数用尽后的处理策略。默认 `'continue'`，返回带错误说明的 `ToolMessage`；`'error'` 重新抛出异常，也可传入自定义消息生成函数。

## 签名 {#signature}

```python
self.on_failure = on_failure
```
