---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState/messages"
title: "messages"
qualifiedName: "langchain.agents.middleware.types.OutputAgentState.messages"
descriptionZh: "智能体的必填输出消息列表。各项为 `AnyMessage`，状态更新通过 `add_messages` 归约器合并。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L368"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体的必填输出消息列表。各项为 `AnyMessage`，状态更新通过 `add_messages` 归约器合并。

## 签名 {#signature}

```python
messages: Required[Annotated[list[AnyMessage], add_messages]]
```
