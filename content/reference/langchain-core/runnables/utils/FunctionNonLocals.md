---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals
title: FunctionNonLocals
kind: class
descriptionZh: 收集函数所访问的非局部变量。
qualifiedName: langchain_core.runnables.utils.FunctionNonLocals
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L308
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

收集函数所访问的非局部变量。

## 签名 {#signature}

```python
class FunctionNonLocals(ast.NodeVisitor):
    ...

def FunctionNonLocals(self) -> None:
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

- <span id="member-__init__-0"></span>[`__init__`](https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals/__init__)

## 属性 {#properties}

- <span id="member-nonlocals-0"></span>[`nonlocals`](https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals/nonlocals)

## 方法 {#methods}

- <span id="member-visit_FunctionDef-0"></span>[`visit_FunctionDef`](https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals/visit_FunctionDef)
- <span id="member-visit_AsyncFunctionDef-1"></span>[`visit_AsyncFunctionDef`](https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals/visit_AsyncFunctionDef)
- <span id="member-visit_Lambda-2"></span>[`visit_Lambda`](https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals/visit_Lambda)
