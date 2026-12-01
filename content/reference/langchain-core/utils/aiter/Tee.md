---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/Tee"
title: "Tee"
qualifiedName: "langchain_core.utils.aiter.Tee"
descriptionZh: "把一个异步迭代器拆分为多个各自推进的异步子迭代器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L161"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

把一个异步迭代器拆分为多个各自推进的异步子迭代器。

子迭代器以相同顺序收到同一批元素，但推进速度可以不同。最快的子迭代器从源读取元素时，会把该元素放入其他子迭代器的缓冲区。各子迭代器持续推进时，可按需消费无限输入；若推进速度相差很大，缓冲可能持续积累，对有限输入可考虑直接构建列表。若在 Tee 外部直接消费底层迭代器，其子迭代器不会收到那些元素。

返回对象支持索引、迭代和解包，以取得各个子迭代器。 可通过 `await tee.aclose()` 或 `async with` 关闭所有子迭代器。如果底层支持并发执行 `anext()`，拆分出的迭代器也支持并发消费；否则应保证同一时间只有一个子迭代器推进源，或使用 `asyncio.Lock` 等锁来串行访问。

## 签名 {#signature}

~~~python
Tee(
    iterable: AsyncIterator[T],
    n: int = 2,
    *,
    lock: AbstractAsyncContextManager[Any] | None = None,
)
~~~

## 参数 {#parameters}

- <span id="iterable"></span>`iterable`（`AsyncIterator[T]`）：要拆分的异步迭代器。
- <span id="n"></span>`n`（`int`）：子迭代器数量，默认为 2。
- <span id="lock"></span>`lock`（`AbstractAsyncContextManager[Any] | None`）：用于同步共享迭代器和缓冲区的上下文管理器。默认值为 `None`，内部使用不加锁的占位对象。

## 继承关系 {#extends}

`Generic[T]`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
__init__(
    self,
    iterable: AsyncIterator[T],
    n: int = 2,
    *,
    lock: AbstractAsyncContextManager[Any] | None = None,
)
~~~

## 方法 {#methods}

- <span id="member-aclose-0"></span>[`aclose`](https://reference.langchain.com/python/langchain-core/utils/aiter/Tee/aclose)：异步关闭当前 Tee 的所有子迭代器。

## 示例 {#examples}

### 比较相邻的传感器样本 {#example-1}

~~~python
async def derivative(sensor_data):
    previous, current = a.tee(sensor_data, n=2)
    await a.anext(previous)  # advance one iterator
    return a.map(operator.sub, previous, current)
~~~

原文使用 `a` 指代 asyncstdlib，并使用标准库的 `operator`；完整运行还需要导入它们和传入异步数据源。
