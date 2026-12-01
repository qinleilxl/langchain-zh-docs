---
source: https://reference.langchain.com/python/deepagents/middleware/memory/MemoryState
title: MemoryState
kind: class
descriptionZh: MemoryMiddleware 的状态结构。
qualifiedName: deepagents.middleware.memory.MemoryState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/memory.py#L87
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`MemoryMiddleware`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware) 的状态结构。

## 签名 {#signature}

```python
MemoryState()
```

## 继承 {#extends}

`AgentState`

## 字段与属性 {#properties}

- <span id="member-memory_contents-0"></span>[`memory_contents`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryState/memory_contents)（`NotRequired[Annotated[dict[str, str], PrivateStateAttr]]`）：将来源路径映射到已加载内容的字典。标记为私有，不包含在智能体最终返回的状态中。
