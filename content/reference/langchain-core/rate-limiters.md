---
title: "限流器"
kind: "module"
descriptionZh: "限流器的基类，以及使用令牌桶算法限制请求频率的进程内实现。"
source: "https://reference.langchain.com/python/langchain-core/rate-limiters"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

## 类 {#section-classes}

- [`BaseRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter)：限流器的基类。在同步代码中调用 `acquire()`，在异步代码中等待 `aacquire()`，以获取请求配额。具体实现可在构造时接收超时参数，限制阻塞调用等待令牌的时间。
- [`InMemoryRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter)：基于令牌桶算法的内存限流器，无法跨进程限流。它只按时间限制请求频率，不考虑输入或输出，因此无法按请求大小限流。
