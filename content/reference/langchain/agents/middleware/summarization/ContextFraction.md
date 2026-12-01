---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextFraction"
title: "ContextFraction"
qualifiedName: "langchain.agents.middleware.summarization.ContextFraction"
descriptionZh: "模型最大输入 token 数的比例。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L156"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

模型最大输入 token 数的比例。

## 签名 {#signature}

```python
ContextFraction = tuple[Literal['fraction'], float]
```

## 说明 {#description}

**示例**

如需设置为模型最大输入 token 数的 50%：

```python
("fraction", 0.5)
```
