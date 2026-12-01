---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams
title: ExponentialJitterParams
kind: class
descriptionZh: 用于配置 `tenacity.wait_exponential_jitter` 的参数。
qualifiedName: langchain_core.runnables.retry.ExponentialJitterParams
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L37
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于配置 `tenacity.wait_exponential_jitter` 的参数。

## 签名 {#signature}

```python
class ExponentialJitterParams(TypedDict, total=False):
    initial: float
    max: float
    exp_base: float
    jitter: float

ExponentialJitterParams()
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    initial: float,
    max: float,
    exp_base: float,
    jitter: float,
)
```

| 名称 | 类型 |
| ------ | ------ |
| `initial` | `float` |
| `max` | `float` |
| `exp_base` | `float` |
| `jitter` | `float` |

## 属性 {#properties}

- <span id="member-initial-0"></span>[`initial`](https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams/initial)：退避计算的初始等待时间。
- <span id="member-max-1"></span>[`max`](https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams/max)：重试之间可以等待的最长时间。
- <span id="member-exp_base-2"></span>[`exp_base`](https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams/exp_base)：指数退避计算使用的底数。
- <span id="member-jitter-3"></span>[`jitter`](https://reference.langchain.com/python/langchain-core/runnables/retry/ExponentialJitterParams/jitter)：通过 `random.uniform(0, jitter)` 采样的随机附加等待时间。
