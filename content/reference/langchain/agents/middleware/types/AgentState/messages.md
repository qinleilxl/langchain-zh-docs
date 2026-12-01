---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/messages"
title: "messages"
qualifiedName: "langchain.agents.middleware.types.AgentState.messages"
descriptionZh: "智能体的消息列表，为必填状态字段。更新通过 LangGraph 的 `add_messages` 归约器合并。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L354"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体的消息列表，为必填状态字段。更新通过 LangGraph 的 `add_messages` 归约器合并。

## 签名 {#signature}

```python
messages: Required[Annotated[list[AnyMessage], add_messages]]
```
