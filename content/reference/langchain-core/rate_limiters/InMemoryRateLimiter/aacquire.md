---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/aacquire"
title: "aacquire"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter.aacquire"
descriptionZh: "异步尝试获取请求令牌。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L220"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步尝试获取请求令牌。

使用异步等待即可让出事件循环；不阻塞其他协程。 每次成功获取会扣除一个令牌；阻塞时在两次检查之间等待 `check_every_n_seconds` 秒。

## 签名 {#signature}

~~~python
async def aacquire(self, *, blocking: bool = True) -> bool:
~~~

## 参数 {#parameters}

- <span id="blocking"></span>`blocking`（`bool`）：默认 `True`，等到能获取令牌为止；设为 `False` 时只尝试一次并立即返回结果。

## 返回值 {#returns}

`bool`：成功获得令牌时为 `True`；非阻塞模式下如果配额不足则为 `False`。
