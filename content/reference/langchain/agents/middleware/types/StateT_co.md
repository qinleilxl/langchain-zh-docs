---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/StateT_co"
title: "StateT_co"
qualifiedName: "langchain.agents.middleware.types.StateT_co"
descriptionZh: "表示智能体状态的协变类型变量，以上界 `AgentState[Any]` 限定，默认同为 `AgentState[Any]`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L379"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示智能体状态的协变类型变量，以上界 `AgentState[Any]` 限定，默认同为 `AgentState[Any]`。

## 签名 {#signature}

```python
StateT_co = TypeVar('StateT_co', bound=AgentState[Any], default=AgentState[Any], covariant=True)
```
