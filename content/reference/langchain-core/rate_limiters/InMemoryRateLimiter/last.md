---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/last"
title: "last"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter.last"
descriptionZh: "记录首次获取尝试或上次实际补充令牌的单调时钟时间。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L159"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

记录首次获取尝试或上次实际补充令牌的单调时钟时间。

初始为 `None`。它不是墙上时钟，也不会在每次检查时更新；经过的时间足以补充至少一个令牌后才会更新时间。

## 签名 {#signature}

~~~python
last: float | None = None
~~~
