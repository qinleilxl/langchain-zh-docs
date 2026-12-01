---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/max_bucket_size"
title: "max_bucket_size"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter.max_bucket_size"
descriptionZh: "令牌桶能积存的请求令牌数上限。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L152"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

令牌桶能积存的请求令牌数上限。

默认值为 `1`，至少应设为 `1`，因为每次请求需要一个完整令牌。增大此值允许累积更多令牌，因而允许更大的短时突发请求量。

## 签名 {#signature}

~~~python
max_bucket_size: float
~~~
