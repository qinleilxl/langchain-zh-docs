---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/StateT_contra"
title: "StateT_contra"
qualifiedName: "langchain.agents.middleware.types.StateT_contra"
descriptionZh: "表示智能体状态的逆变类型变量，以上界 `AgentState[Any]` 限定。此声明不设置默认类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L380"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示智能体状态的逆变类型变量，以上界 `AgentState[Any]` 限定。此声明不设置默认类型。

## 签名 {#signature}

```python
StateT_contra = TypeVar('StateT_contra', bound=AgentState[Any], contravariant=True)
```
