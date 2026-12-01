---
source: https://reference.langchain.com/python/deepagents/graph/DeepAgentState
title: DeepAgentState
kind: class
descriptionZh: 使用 DeltaChannel 存储消息以减缓检查点的增长。
status: translated
qualifiedName: deepagents.graph.DeepAgentState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/graph.py#L77
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

带有 `DeltaChannel` 消息通道的 `AgentState`，将检查点大小的增长从 O(N²) 降到 O(N)。

## 签名 {#signature}

```python
DeepAgentState()
```

## 继承 {#extends}

- `AgentState`

## 属性 {#properties}

- <span id="member-messages-0"></span>[`messages: Required[Annotated[list[AnyMessage], DeltaChannel(_messages_delta_reducer, snapshot_frequency=50)]]`](https://reference.langchain.com/python/deepagents/graph/DeepAgentState/messages)
