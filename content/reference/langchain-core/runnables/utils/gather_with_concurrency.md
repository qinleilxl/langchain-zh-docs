---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/gather_with_concurrency
title: gather_with_concurrency
kind: function
descriptionZh: 等待一组协程，并限制同时运行的协程数量。
qualifiedName: langchain_core.runnables.utils.gather_with_concurrency
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L66
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

等待一组协程，并限制同时运行的协程数量。

## 签名 {#signature}

```python
async def gather_with_concurrency(n: int | None, *coros: Coroutine[Any, Any, Any]) -> list[Any]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="n"></span>`n` | `int \| None` | 是 | 允许同时运行的协程数。 |
| <span id="coros"></span>`*coros` | `Coroutine[Any, Any, Any]` | 否 | 要运行的一组协程。 |

## 返回值 {#returns}

`list[Any]`

协程的运行结果。
