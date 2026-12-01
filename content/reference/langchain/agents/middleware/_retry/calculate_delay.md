---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_retry/calculate_delay"
title: "calculate_delay"
qualifiedName: "langchain.agents.middleware._retry.calculate_delay"
descriptionZh: "计算本次重试的等待时间，支持指数退避和可选的随机抖动。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_retry.py#L98"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

计算本次重试的等待时间，支持指数退避和可选的随机抖动。

## 签名 {#signature}

```python
def calculate_delay(
    retry_number: int,
    *,
    backoff_factor: float,
    initial_delay: float,
    max_delay: float,
    jitter: bool,
) -> float:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="retry_number"></span>`retry_number` | `int` | 是 | 本次重试的序号，从 0 开始。 |
| <span id="backoff_factor"></span>`backoff_factor` | `float` | 是 | 指数退避的倍率。设置为 `0.0` 可使用固定等待时间。 |
| <span id="initial_delay"></span>`initial_delay` | `float` | 是 | 首次重试前的等待时间，单位为秒。 |
| <span id="max_delay"></span>`max_delay` | `float` | 是 | 两次尝试之间的最长等待时间，单位为秒，用于限制指数退避的增长。 |
| <span id="jitter"></span>`jitter` | `bool` | 是 | 是否为等待时间加入随机抖动，避免大量调用同时重试。 |

## 返回值 {#returns}

`float`

距下一次重试的等待时间，单位为秒。

**说明：** 实现会先将基础等待时间限制在 `max_delay` 以内，再在启用时加入 ±25% 的随机抖动。因此最终等待时间可能高于退避上限。
