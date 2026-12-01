---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_retry/validate_retry_params"
title: "validate_retry_params"
qualifiedName: "langchain.agents.middleware._retry.validate_retry_params"
descriptionZh: "验证重试参数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_retry.py#L39"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

验证重试参数。

## 签名 {#signature}

```python
def validate_retry_params(
    max_retries: int,
    initial_delay: float,
    max_delay: float,
    backoff_factor: float,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="max_retries"></span>`max_retries` | `int` | 是 | 最多允许的重试次数。 |
| <span id="initial_delay"></span>`initial_delay` | `float` | 是 | 首次重试前的等待时间，单位为秒。 |
| <span id="max_delay"></span>`max_delay` | `float` | 是 | 两次尝试之间的最长等待时间，单位为秒。 |
| <span id="backoff_factor"></span>`backoff_factor` | `float` | 是 | 指数退避的倍率。 |

## 异常 {#raises}

- `ValueError`：任一参数为负数时抛出。
