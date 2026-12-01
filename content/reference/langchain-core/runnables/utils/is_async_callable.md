---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/is_async_callable
title: is_async_callable
kind: function
descriptionZh: 检查函数是否为异步可调用对象。
qualifiedName: langchain_core.runnables.utils.is_async_callable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L785
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查函数是否为异步可调用对象。

## 签名 {#signature}

```python
def is_async_callable(func: Any) -> TypeGuard[Callable[..., Awaitable[Any]]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Any` | 是 | 要检查的目标函数。 |

## 返回值 {#returns}

`TypeGuard[Callable[..., Awaitable[Any]]]`

如果函数是异步的，则返回 `True`；否则返回 `False`。
