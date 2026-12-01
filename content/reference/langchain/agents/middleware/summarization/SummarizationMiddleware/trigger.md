---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/trigger"
title: "trigger"
qualifiedName: "langchain.agents.middleware.summarization.SummarizationMiddleware.trigger"
descriptionZh: "触发摘要的阈值配置或条件列表；设为 `None` 时不自动触发。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L432"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

触发摘要的阈值配置或条件列表；设为 `None` 时不自动触发。

## 签名 {#signature}

```python
self.trigger: ContextSize | TriggerClause | list[ContextSize | TriggerClause] | None = self._copy_trigger(trigger)
```
