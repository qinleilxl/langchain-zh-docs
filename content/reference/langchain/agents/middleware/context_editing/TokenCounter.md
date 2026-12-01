---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/TokenCounter"
title: "TokenCounter"
qualifiedName: "langchain.agents.middleware.context_editing.TokenCounter"
descriptionZh: "计算消息序列 token 数的可调用类型，接收 `BaseMessage` 序列并返回整数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L38"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

计算消息序列 token 数的可调用类型，接收 `BaseMessage` 序列并返回整数。

## 签名 {#signature}

```python
TokenCounter = Callable[[Sequence[BaseMessage]], int]
```
