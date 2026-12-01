---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/py_anext"
title: "py_anext"
qualifiedName: "langchain_core.utils.aiter.py_anext"
descriptionZh: "供测试使用的纯 Python 异步迭代取值函数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供测试使用的纯 Python 异步迭代取值函数。

**已弃用：** 从 1.1.2 起弃用，计划在 2.0.0 移除。此实现接近内置 `anext()` 的 C 版本，可用于比较异步协程、`__anext__()` 和所返回生成器的 `send()`、`throw()` 行为。

## 签名 {#signature}

~~~python
py_anext(
    iterator: AsyncIterator[T], default: T | Any = _no_default
) -> Awaitable[T | Any | None]
~~~

## 参数 {#parameters}

- <span id="iterator"></span>`iterator`（`AsyncIterator[T]`）：要推进的异步迭代器。
- <span id="default"></span>`default`（`T | Any`）：迭代器耗尽时采用的值；省略则不拦截 `StopAsyncIteration`。

## 返回值 {#returns}

`Awaitable[T | Any | None]`：等待后得到下一个元素，或在耗尽时得到指定的默认值。

## 异常 {#raises}

参数不是异步迭代器时抛出 `TypeError`；迭代器耗尽且未传默认值时，等待结果会引发 `StopAsyncIteration`。
