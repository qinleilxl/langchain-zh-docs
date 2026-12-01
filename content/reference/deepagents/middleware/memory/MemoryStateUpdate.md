---
source: https://reference.langchain.com/python/deepagents/middleware/memory/MemoryStateUpdate
title: MemoryStateUpdate
kind: class
descriptionZh: MemoryMiddleware 返回的状态更新。
qualifiedName: deepagents.middleware.memory.MemoryStateUpdate
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/memory.py#L98
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`MemoryMiddleware`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware) 返回的状态更新。

## 签名 {#signature}

```python
MemoryStateUpdate()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    memory_contents: dict[str, str],
)
```

## 字段与属性 {#properties}

- <span id="member-memory_contents-0"></span>[`memory_contents`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryStateUpdate/memory_contents)（`dict[str, str]`）：要保存到状态的记忆内容，按来源路径组织。
