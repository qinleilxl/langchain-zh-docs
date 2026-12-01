---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/token_counter"
title: "token_counter"
qualifiedName: "langchain.agents.middleware.summarization.SummarizationMiddleware.token_counter"
descriptionZh: "统计消息 token 数的函数，可用于评估触发条件和保留范围。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L445"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

统计消息 token 数的函数，可用于评估触发条件和保留范围。

## 签名 {#signature}

```python
self.token_counter = _get_approximate_token_counter(self.model)
```
