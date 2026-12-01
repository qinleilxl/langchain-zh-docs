---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/requests_per_second"
title: "requests_per_second"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter.requests_per_second"
descriptionZh: "每秒补充到桶中的请求令牌数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L147"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每秒补充到桶中的请求令牌数。

默认值为 `1`，可设为小数。例如 `0.1` 平均每 10 秒补充一个请求令牌。这里的令牌与 LLM 词元无关。

## 签名 {#signature}

~~~python
requests_per_second: float
~~~
