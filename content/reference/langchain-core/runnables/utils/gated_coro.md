---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/gated_coro
title: gated_coro
kind: function
descriptionZh: 使用信号量控制协程的运行。
qualifiedName: langchain_core.runnables.utils.gated_coro
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L50
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用信号量控制协程的运行。

## 签名 {#signature}

```python
async def gated_coro(semaphore: asyncio.Semaphore, coro: Coroutine[Any, Any, Any]) -> Any:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="semaphore"></span>`semaphore` | `asyncio.Semaphore` | 是 | 要使用的信号量。 |
| <span id="coro"></span>`coro` | `Coroutine[Any, Any, Any]` | 是 | 要运行的协程。 |

## 返回值 {#returns}

`Any`

协程返回的结果。
