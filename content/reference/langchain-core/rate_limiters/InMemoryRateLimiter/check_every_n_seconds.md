---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/check_every_n_seconds"
title: "check_every_n_seconds"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter.check_every_n_seconds"
descriptionZh: "阻塞模式检查可用令牌之间等待的秒数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L161"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

阻塞模式检查可用令牌之间等待的秒数。

默认值为 `0.1`，可使用小数。非阻塞模式只尝试一次，不使用此等待间隔。

## 签名 {#signature}

~~~python
check_every_n_seconds: float
~~~
