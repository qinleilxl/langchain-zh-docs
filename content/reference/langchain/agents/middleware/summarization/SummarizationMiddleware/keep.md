---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/keep"
title: "keep"
qualifiedName: "langchain.agents.middleware.summarization.SummarizationMiddleware.keep"
descriptionZh: "生成旧消息的摘要后，应保留的近期上下文大小。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L443"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

生成旧消息的摘要后，应保留的近期上下文大小。

## 签名 {#signature}

```python
self.keep = self._validate_context_size(keep, 'keep')
```
