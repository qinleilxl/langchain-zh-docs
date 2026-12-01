---
source: https://reference.langchain.com/python/langchain-core/runnables/graph/Branch
title: Branch
kind: class
descriptionZh: 图中的分支定义。
qualifiedName: langchain_core.runnables.graph.Branch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/graph.py#L133
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

图中的分支定义。

## 签名 {#signature}

```python
class Branch(NamedTuple):
    condition: Callable[..., str]
    ends: dict[str, str] | None
```

## 继承关系 {#extends}

- `NamedTuple`

## 属性 {#properties}

- <span id="member-condition-0"></span>[`condition`](https://reference.langchain.com/python/langchain-core/runnables/graph/Branch/condition)：返回条件字符串表示的可调用对象。
- <span id="member-ends-1"></span>[`ends`](https://reference.langchain.com/python/langchain-core/runnables/graph/Branch/ends)：可选字典，记录各分支终点的节点 ID。
