---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource
title: GetLambdaSource
kind: class
descriptionZh: 获取 lambda 函数的源代码。
qualifiedName: langchain_core.runnables.utils.GetLambdaSource
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L349
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取 lambda 函数的源代码。

## 签名 {#signature}

```python
class GetLambdaSource(ast.NodeVisitor):
    ...

def GetLambdaSource(self) -> None:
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

- <span id="member-__init__-0"></span>[`__init__`](https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource/__init__)

## 属性 {#properties}

- <span id="member-source-0"></span>[`source`](https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource/source)
- <span id="member-count-1"></span>[`count`](https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource/count)

## 方法 {#methods}

- <span id="member-visit_Lambda-0"></span>[`visit_Lambda`](https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource/visit_Lambda)
