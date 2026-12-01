---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextMessages"
title: "ContextMessages"
qualifiedName: "langchain.agents.middleware.summarization.ContextMessages"
descriptionZh: "消息条数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L178"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

消息条数。

## 签名 {#signature}

```python
ContextMessages = tuple[Literal['messages'], int]
```

## 说明 {#description}

**示例**

如需指定 50 条消息：

```python
("messages", 50)
```
