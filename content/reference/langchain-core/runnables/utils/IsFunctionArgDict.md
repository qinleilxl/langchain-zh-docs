---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict
title: IsFunctionArgDict
kind: class
descriptionZh: 检查函数的第一个参数是否为字典。
qualifiedName: langchain_core.runnables.utils.IsFunctionArgDict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L212
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查函数的第一个参数是否为字典。

## 签名 {#signature}

```python
class IsFunctionArgDict(ast.NodeVisitor):
    ...

def IsFunctionArgDict(self) -> None:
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

- <span id="member-__init__-0"></span>[`__init__`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict/__init__)

## 属性 {#properties}

- <span id="member-keys-0"></span>[`keys`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict/keys)

## 方法 {#methods}

- <span id="member-visit_Lambda-0"></span>[`visit_Lambda`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict/visit_Lambda)
- <span id="member-visit_FunctionDef-1"></span>[`visit_FunctionDef`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict/visit_FunctionDef)
- <span id="member-visit_AsyncFunctionDef-2"></span>[`visit_AsyncFunctionDef`](https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict/visit_AsyncFunctionDef)
