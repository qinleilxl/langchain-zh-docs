---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/jump_to"
title: "jump_to"
qualifiedName: "langchain.agents.middleware.types.AgentState.jump_to"
descriptionZh: "可选的节点跳转目标。该字段使用 `EphemeralValue`，是临时的内部状态，不出现在智能体的输入或输出模式中。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L355"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可选的节点跳转目标。该字段使用 `EphemeralValue`，是临时的内部状态，不出现在智能体的输入或输出模式中。

## 签名 {#signature}

```python
jump_to: NotRequired[Annotated[JumpTo | None, EphemeralValue, PrivateStateAttr]]
```
