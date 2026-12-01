---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/structured_response"
title: "structured_response"
qualifiedName: "langchain.agents.middleware.types.AgentState.structured_response"
descriptionZh: "智能体产生的可选结构化响应，类型为 `ResponseT`。该字段不会包含在智能体的输入模式中。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L356"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体产生的可选结构化响应，类型为 `ResponseT`。该字段不会包含在智能体的输入模式中。

## 签名 {#signature}

```python
structured_response: NotRequired[Annotated[ResponseT, OmitFromInput]]
```
