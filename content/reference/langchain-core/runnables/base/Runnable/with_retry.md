---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry
title: with_retry
kind: method
descriptionZh: 创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
qualifiedName: langchain_core.runnables.base.Runnable.with_retry
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2153
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。

## 签名 {#signature}

```python
def with_retry(self, *, retry_if_exception_type: tuple[type[BaseException], ...] | Callable[[BaseException], bool]=(Exception,), wait_exponential_jitter: bool=True, exponential_jitter_params: ExponentialJitterParams | None=None, stop_after_attempt: int=3) -> Runnable[Input, Output]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import RunnableLambda

count = 0

def _lambda(x: int) -> None:
    global count
    count = count + 1
    if x == 1:
        raise ValueError("x is 1")
    else:
        pass

runnable = RunnableLambda(_lambda)
try:
    runnable.with_retry(
        stop_after_attempt=2,
        retry_if_exception_type=(ValueError,),
    ).invoke(1)
except ValueError:
    pass

assert count == 2
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="retry_if_exception_type"></span>`retry_if_exception_type` | `tuple[type[BaseException], ...] \| Callable[[BaseException], bool]` | 否 | 要重试的异常类型元组，或接收已抛出异常并判断是否重试的可调用对象。 默认值：`(Exception,)`。 |
| <span id="wait_exponential_jitter"></span>`wait_exponential_jitter` | `bool` | 否 | 是否在两次尝试之间的等待时间中加入随机抖动。 默认值：`True`。 |
| <span id="stop_after_attempt"></span>`stop_after_attempt` | `int` | 否 | 放弃前最多尝试的次数。 默认值：`3`。 |
| <span id="exponential_jitter_params"></span>`exponential_jitter_params` | `ExponentialJitterParams \| None` | 否 | 传给 `tenacity.wait_exponential_jitter` 的参数：`initial`、`max`、`exp_base` 和 `jitter`，类型均为 `float`。 默认值：`None`。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
