---
source: https://reference.langchain.com/python/langgraph.store/base/batch/F
title: F
kind: type
descriptionZh: 用于标注可调用对象的泛型变量。
qualifiedName: langgraph.store.base.batch.F
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L31
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

用于标注可调用对象的泛型变量。

此类型变量的上界是 `Callable`，用来在包装函数时保留原函数类型。

## 签名 {#signature}

```python
F = TypeVar('F', bound=Callable)
```
