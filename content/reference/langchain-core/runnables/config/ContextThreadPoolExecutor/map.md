---
source: https://reference.langchain.com/python/langchain-core/runnables/config/ContextThreadPoolExecutor/map
title: map
kind: method
descriptionZh: 将函数映射到一个或多个可迭代对象。
qualifiedName: langchain_core.runnables.config.ContextThreadPoolExecutor.map
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L630
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将函数映射到一个或多个可迭代对象。

## 签名 {#signature}

```python
def map(self, fn: Callable[..., T], *iterables: Iterable[Any], **kwargs: Any) -> Iterator[T]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="fn"></span>`fn` | `Callable[..., T]` | 是 | 要应用的函数。 |
| <span id="iterables"></span>`*iterables` | `Iterable[Any]` | 否 | 要遍历的可迭代对象。 |
| <span id="timeout"></span>`timeout` | `unknown` | 是 | 映射操作的超时时间。 |
| <span id="chunksize"></span>`chunksize` | `unknown` | 是 | 映射操作的分块大小。 |

## 返回值 {#returns}

`Iterator[T]`

生成映射结果的迭代器。
