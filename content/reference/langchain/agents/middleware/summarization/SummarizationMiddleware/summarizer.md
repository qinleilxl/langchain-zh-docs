---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/summarizer"
title: "summarizer"
qualifiedName: "langchain.agents.middleware.summarization.SummarizationMiddleware.summarizer"
descriptionZh: "可选的自定义摘要生成器，接收选中的消息并返回摘要文本。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L458"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可选的自定义摘要生成器，接收选中的消息并返回摘要文本。

## 签名 {#signature}

```python
self.summarizer: Runnable[list[AnyMessage], str] | None = None
```
