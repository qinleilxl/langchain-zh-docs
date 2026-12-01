---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter/acquire"
title: "acquire"
qualifiedName: "langchain_core.rate_limiters.BaseRateLimiter.acquire"
descriptionZh: "同步尝试获取请求令牌。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L28"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

同步尝试获取请求令牌。

在阻塞模式下，调用线程等待配额可用。

## 签名 {#signature}

~~~python
@abc.abstractmethod
def acquire(self, *, blocking: bool = True) -> bool:
~~~

## 参数 {#parameters}

- <span id="blocking"></span>`blocking`（`bool`）：默认 `True`，等到能获取令牌为止；设为 `False` 时只尝试一次并立即返回结果。

## 返回值 {#returns}

`bool`：成功获得令牌时为 `True`；非阻塞模式下如果配额不足则为 `False`。
