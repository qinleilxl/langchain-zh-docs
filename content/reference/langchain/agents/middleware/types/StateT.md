---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/StateT"
title: "StateT"
qualifiedName: "langchain.agents.middleware.types.StateT"
descriptionZh: "表示智能体状态的类型变量，以上界 `AgentState[Any]` 限定，也默认使用该类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L378"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示智能体状态的类型变量，以上界 `AgentState[Any]` 限定，也默认使用该类型。

## 签名 {#signature}

```python
StateT = TypeVar('StateT', bound=AgentState[Any], default=AgentState[Any])
```
