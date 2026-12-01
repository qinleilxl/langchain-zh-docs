---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter"
title: "BaseRateLimiter"
qualifiedName: "langchain_core.rate_limiters.BaseRateLimiter"
descriptionZh: "限流器的抽象基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L11"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

限流器的抽象基类。

同步代码调用 `acquire()`，异步代码等待 `aacquire()`。实现可在构造时提供超时设置，限制阻塞调用等待令牌的时间；基类不规定超时参数。

限流等待时间目前不会单独显示在追踪记录或回调中。聊天模型的调用总时长会同时计入等待配额的时间和实际请求耗时。

## 签名 {#signature}

~~~python
class BaseRateLimiter(abc.ABC):
~~~

## 继承关系 {#extends}

`abc.ABC`

## 方法 {#methods}

- <span id="member-acquire-0"></span>[`acquire`](https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter/acquire)：同步尝试获取请求令牌。
- <span id="member-aacquire-1"></span>[`aacquire`](https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter/aacquire)：异步尝试获取请求令牌。
