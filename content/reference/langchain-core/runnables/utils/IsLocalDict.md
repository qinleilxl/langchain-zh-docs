---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict
title: IsLocalDict
kind: class
descriptionZh: 检查某个名称是否被当作局部字典使用。
qualifiedName: langchain_core.runnables.utils.IsLocalDict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L162
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查某个名称是否被当作局部字典使用。

## 签名 {#signature}

```python
class IsLocalDict(ast.NodeVisitor):
    ...

def IsLocalDict(self, name: str, keys: set[str]) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 是 | 要检查的名称。 |
| <span id="keys"></span>`keys` | `set[str]` | 是 | 用于收集键的集合。 |

## 继承关系 {#extends}

- `ast.NodeVisitor`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, name: str, keys: set[str]) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `name` | `str` |
| `keys` | `set[str]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict/name)
- <span id="member-keys-1"></span>[`keys`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict/keys)

## 方法 {#methods}

- <span id="member-visit_Subscript-0"></span>[`visit_Subscript`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict/visit_Subscript)：访问下标表达式节点。
- <span id="member-visit_Call-1"></span>[`visit_Call`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict/visit_Call)：访问函数调用表达式节点。
