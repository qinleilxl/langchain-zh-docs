---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/is_async_generator
title: is_async_generator
kind: function
descriptionZh: 检查函数是否为异步生成器函数。
qualifiedName: langchain_core.runnables.utils.is_async_generator
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L768
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查函数是否为异步生成器函数。

## 签名 {#signature}

```python
def is_async_generator(func: Any) -> TypeGuard[Callable[..., AsyncIterator[Any]]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Any` | 是 | 要检查的目标函数。 |

## 返回值 {#returns}

`TypeGuard[Callable[..., AsyncIterator[Any]]]`

如果函数是异步生成器函数，则返回 `True`；否则返回 `False`。
