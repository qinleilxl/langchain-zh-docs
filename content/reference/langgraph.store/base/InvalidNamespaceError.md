---
source: https://reference.langchain.com/python/langgraph.store/base/InvalidNamespaceError
title: InvalidNamespaceError
kind: exception
descriptionZh: 当存储收到无效的命名空间时抛出的异常。
qualifiedName: langgraph.store.base.InvalidNamespaceError
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L541
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

当存储收到无效的命名空间时抛出的异常。

这是 `ValueError` 的子类，沿用其构造方式。命名空间标签不是字符串、为空、含有点号或含有 NUL 字符时，会触发此异常。具体操作可能还有额外要求。例如，写入操作还要求命名空间非空，且首个标签不能是保留名称 `"langgraph"`。

## 定义 {#signature}

```python
class InvalidNamespaceError(ValueError): ...
```

## 继承关系 {#extends}

- `ValueError`
