---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter"
title: "InMemoryRateLimiter"
qualifiedName: "langchain_core.rate_limiters.InMemoryRateLimiter"
descriptionZh: "使用令牌桶算法限制请求频率的进程内限流器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/rate_limiters.py#L67"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

使用令牌桶算法限制请求频率的进程内限流器。

令牌按指定速率补充，每次请求消耗一个令牌。配额不足时，阻塞模式会等待，非阻塞模式则立即返回。这里的令牌是请求配额，与 LLM 处理文本的词元无关。

此限流器是线程安全的，可同时用于同步和异步调用，但各进程拥有各自的令牌桶。它只根据时间限流，不考虑输入、输出或请求大小。桶初始为空，首次尝试获取令牌时才开始计时。

本实现没有超时参数；若等待时间必须有上限，可使用非阻塞模式由调用方安排重试，或在异步调用的外层设置超时。

## 签名 {#signature}

~~~python
InMemoryRateLimiter(
    *,
    requests_per_second: float = 1,
    check_every_n_seconds: float = 0.1,
    max_bucket_size: float = 1,
) -> None
~~~

## 继承关系 {#extends}

[`BaseRateLimiter`](https://reference.langchain.com/python/langchain-core/rate_limiters/BaseRateLimiter)

## 参数 {#parameters}

- <span id="requests_per_second"></span>`requests_per_second`（`float`）：每秒向桶中补充的请求令牌数，默认 `1`。令牌可以换取发起请求的配额。
- <span id="check_every_n_seconds"></span>`check_every_n_seconds`（`float`）：阻塞等待时检查可用令牌的间隔，单位为秒，允许小数。默认 `0.1`。
- <span id="max_bucket_size"></span>`max_bucket_size`（`float`）：桶能容纳的最大令牌数，至少应为 `1`，默认 `1`。它决定可积累的突发请求配额。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    *,
    requests_per_second: float = 1,
    check_every_n_seconds: float = 0.1,
    max_bucket_size: float = 1,
) -> None:
~~~

## 示例 {#description}

此示例还需要安装 `langchain-anthropic` 并配置 Anthropic 凭据；构造限流器本身不需要调用模型。

~~~python
import time

from langchain_core.rate_limiters import InMemoryRateLimiter

rate_limiter = InMemoryRateLimiter(
    requests_per_second=0.1,  # <-- Can only make a request once every 10 seconds!!
    check_every_n_seconds=0.1,  # Wake up every 100 ms to check whether allowed to make a request,
    max_bucket_size=10,  # Controls the maximum burst size.
)

from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model_name="claude-sonnet-5", rate_limiter=rate_limiter)

for _ in range(5):
    tic = time.time()
    model.invoke("hello")
    toc = time.time()
    print(toc - tic)
~~~

## 属性 {#properties}

- <span id="member-requests_per_second-0"></span>[`requests_per_second`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/requests_per_second)：每秒补充到桶中的请求令牌数。
- <span id="member-available_tokens-1"></span>[`available_tokens`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/available_tokens)：令牌桶中目前可用的请求令牌数。
- <span id="member-max_bucket_size-2"></span>[`max_bucket_size`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/max_bucket_size)：令牌桶能积存的请求令牌数上限。
- <span id="member-last-3"></span>[`last`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/last)：记录首次获取尝试或上次实际补充令牌的单调时钟时间。
- <span id="member-check_every_n_seconds-4"></span>[`check_every_n_seconds`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/check_every_n_seconds)：阻塞模式检查可用令牌之间等待的秒数。

## 方法 {#methods}

- <span id="member-acquire-0"></span>[`acquire`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/acquire)：同步尝试获取请求令牌。
- <span id="member-aacquire-1"></span>[`aacquire`](https://reference.langchain.com/python/langchain-core/rate_limiters/InMemoryRateLimiter/aacquire)：异步尝试获取请求令牌。

## 相关文档 {#related-docs}

- [Deep Agents 的容错机制](https://docs.langchain.com/oss/python/deepagents/fault-tolerance)
- [处理模型限流](https://docs.langchain.com/langsmith/handle-model-rate-limiting)
- [用新智能体运行回测](https://docs.langchain.com/langsmith/run-backtests-new-agent)
- [LangFair 集成](https://docs.langchain.com/oss/python/integrations/providers/langfair)
