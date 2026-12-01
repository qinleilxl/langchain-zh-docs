---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/available_tokens"
title: "available_tokens"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter.available_tokens"
descriptionZh: "令牌桶中目前可用的请求令牌数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L150"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

令牌桶中目前可用的请求令牌数。

初始化为 `0.0`。检查令牌时按经过的时间补充，每次成功获取扣除一个令牌。

## 签名 {#signature}

~~~python
available_tokens: float = 0.0
~~~
