---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/Func"
title: "Func"
qualifiedName: "langchain_core.callbacks.manager.Func"
descriptionZh: "约束为可调用对象的类型变量，用于保留 `shielded` 所装饰函数的类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L229"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

约束为可调用对象的类型变量，用于保留 `shielded` 所装饰函数的类型。

## 签名 {#signature}

```python
Func = TypeVar('Func', bound=Callable[..., Any])
```
