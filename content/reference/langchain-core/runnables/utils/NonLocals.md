---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals
title: NonLocals
kind: class
descriptionZh: 收集代码所访问的非局部变量。
qualifiedName: langchain_core.runnables.utils.NonLocals
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L256
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

收集代码所访问的非局部变量。

## 签名 {#signature}

```python
class NonLocals(ast.NodeVisitor):
    ...

def NonLocals(self) -> None:
    ...
```

## 继承关系 {#extends}

- `ast.NodeVisitor`

## 构造函数 {#constructors}

```python
def __init__(self) -> None:
    ...
```

## 成员 {#members}

- <span id="member-__init__-0"></span>[`__init__`](https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals/__init__)

## 属性 {#properties}

- <span id="member-loads-0"></span>[`loads`](https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals/loads)
- <span id="member-stores-1"></span>[`stores`](https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals/stores)

## 方法 {#methods}

- <span id="member-visit_Name-0"></span>[`visit_Name`](https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals/visit_Name)
- <span id="member-visit_Attribute-1"></span>[`visit_Attribute`](https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals/visit_Attribute)
