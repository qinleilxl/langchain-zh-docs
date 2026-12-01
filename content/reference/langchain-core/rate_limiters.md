---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters"
title: "rate_limiters"
qualifiedName: "langchain_core.rate_limiters"
descriptionZh: "限流器接口及进程内令牌桶实现。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

限流器接口及进程内令牌桶实现。

限流器根据时间控制请求频率。同步代码调用 `acquire()`，异步代码用 `await aacquire()`；这些令牌表示发起请求的配额，不是模型处理文本时所使用的词元。

## 类 {#classes}

- <span id="member-BaseRateLimiter-0"></span>[`BaseRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter)：限流器的抽象基类。
- <span id="member-InMemoryRateLimiter-1"></span>[`InMemoryRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter)：使用令牌桶算法限制请求频率的进程内限流器。
