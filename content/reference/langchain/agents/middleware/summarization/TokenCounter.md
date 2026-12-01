---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/TokenCounter"
title: "TokenCounter"
qualifiedName: "langchain.agents.middleware.summarization.TokenCounter"
descriptionZh: "接收消息序列并返回 token 数的可调用对象类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L40"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

接收消息序列并返回 token 数的可调用对象类型。

## 签名 {#signature}

```python
TokenCounter = Callable[[Iterable[MessageLikeRepresentation]], int]
```
