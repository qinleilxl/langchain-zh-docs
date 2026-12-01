---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/tee_peer"
title: "tee_peer"
qualifiedName: "langchain_core.utils.aiter.tee_peer"
descriptionZh: "从共享的异步迭代器取值，并为同组迭代器维护缓冲。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L103"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从共享的异步迭代器取值，并为同组迭代器维护缓冲。

子迭代器先读取自己的缓冲；需要时才推进共享源。读到的值会进入各子迭代器对应的缓冲区。关闭最后一个仍在使用的子迭代器时，如果共享源提供关闭方法，也会尝试关闭源。

## 签名 {#signature}

~~~python
tee_peer(
    iterator: AsyncIterator[T],
    # the buffer specific to this peer
    buffer: deque[T],
    # the buffers of all peers, including our own
    peers: list[deque[T]],
    lock: AbstractAsyncContextManager[Any],
) -> AsyncGenerator[T, None]
~~~

## 参数 {#parameters}

- <span id="iterator"></span>`iterator`（`AsyncIterator[T]`）：共享的底层迭代器。
- <span id="buffer"></span>`buffer`（`deque[T]`）：本子迭代器的双端队列。
- <span id="peers"></span>`peers`（`list[deque[T]]`）：组内所有子迭代器的缓冲区。
- <span id="lock"></span>`lock`（`AbstractAsyncContextManager[Any]`）：用于同步共享迭代器和缓冲区的上下文管理器。

## 返回值 {#returns}

`AsyncGenerator[T, None]`：逐个生成该子迭代器收到的元素。
