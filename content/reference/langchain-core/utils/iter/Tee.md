---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/iter/Tee"
title: "Tee"
qualifiedName: "langchain_core.utils.iter.Tee"
descriptionZh: "把一个同步迭代器拆分为多个各自推进的子迭代器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/iter.py#L91"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

把一个同步迭代器拆分为多个各自推进的子迭代器。

子迭代器以相同顺序收到同一批元素，但推进速度可以不同。最快的子迭代器从源读取元素时，会把该元素放入其他子迭代器的缓冲区。各子迭代器持续推进时，可按需消费无限输入；若推进速度相差很大，缓冲可能持续积累，对有限输入可考虑直接构建列表。若在 Tee 外部直接消费底层迭代器，其子迭代器不会收到那些元素。

返回对象支持索引、迭代和解包，以取得各个子迭代器。 可调用 `close()` 或使用普通的 `with` 上下文来关闭所有子迭代器。若可能由多个线程同时推进，应提供同步锁，例如 `threading.Lock`。

## 签名 {#signature}

~~~python
Tee(
    iterable: Iterator[T],
    n: int = 2,
    *,
    lock: AbstractContextManager[Any] | None = None,
)
~~~

## 参数 {#parameters}

- <span id="iterable"></span>`iterable`（`Iterator[T]`）：要拆分的同步迭代器。
- <span id="n"></span>`n`（`int`）：子迭代器数量，默认为 2。
- <span id="lock"></span>`lock`（`AbstractContextManager[Any] | None`）：用于同步共享迭代器和缓冲区的上下文管理器。默认值为 `None`，内部使用不加锁的占位对象。

## 继承关系 {#extends}

`Generic[T]`

## 构造方法 {#constructors}

<span id="member-__init__-0"></span>

~~~python
__init__(
    self,
    iterable: Iterator[T],
    n: int = 2,
    *,
    lock: AbstractContextManager[Any] | None = None,
)
~~~

## 方法 {#methods}

- <span id="member-close-0"></span>[`close`](https://reference.langchain.com/python/langchain-core/utils/iter/Tee/close)：关闭当前 Tee 的所有子迭代器。

## 示例 {#examples}

### 对照：上游保留的异步示例 {#example-1}

~~~python
async def derivative(sensor_data):
    previous, current = a.tee(sensor_data, n=2)
    await a.anext(previous)  # advance one iterator
    return a.map(operator.sub, previous, current)
~~~

上游把异步示例也放在同步类的说明中，所以这段原文代码不适用于本同步类。此处的 `Tee` 使用 `next()`、`with` 和 `close()`。
