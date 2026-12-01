---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners
title: with_alisteners
kind: method
descriptionZh: 为 `Runnable` 绑定异步生命周期监听器。
qualifiedName: langchain_core.runnables.base.Runnable.with_alisteners
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2034
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为 `Runnable` 绑定异步生命周期监听器。

返回一个新的 `Runnable`。

`Run` 对象包含本次运行的信息，包括 `id`、`type`、`input`、`output`、`error`、`start_time`、`end_time`，以及为运行添加的任何标签或元数据。

## 签名 {#signature}

```python
def with_alisteners(self, *, on_start: AsyncListener | None=None, on_end: AsyncListener | None=None, on_error: AsyncListener | None=None) -> Runnable[Input, Output]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import RunnableLambda, Runnable
from datetime import datetime, timezone
import time
import asyncio

def format_t(timestamp: float) -> str:
    return datetime.fromtimestamp(timestamp, tz=timezone.utc).isoformat()

async def test_runnable(time_to_sleep: int):
    print(f"Runnable[{time_to_sleep}s]: starts at {format_t(time.time())}")
    await asyncio.sleep(time_to_sleep)
    print(f"Runnable[{time_to_sleep}s]: ends at {format_t(time.time())}")

async def fn_start(run_obj: Runnable):
    print(f"on start callback starts at {format_t(time.time())}")
    await asyncio.sleep(3)
    print(f"on start callback ends at {format_t(time.time())}")

async def fn_end(run_obj: Runnable):
    print(f"on end callback starts at {format_t(time.time())}")
    await asyncio.sleep(2)
    print(f"on end callback ends at {format_t(time.time())}")

runnable = RunnableLambda(test_runnable).with_alisteners(
    on_start=fn_start, on_end=fn_end
)

async def concurrent_runs():
    await asyncio.gather(runnable.ainvoke(2), runnable.ainvoke(3))

asyncio.run(concurrent_runs())
# Result:
# on start callback starts at 2025-03-01T07:05:22.875378+00:00
# on start callback starts at 2025-03-01T07:05:22.875495+00:00
# on start callback ends at 2025-03-01T07:05:25.878862+00:00
# on start callback ends at 2025-03-01T07:05:25.878947+00:00
# Runnable[2s]: starts at 2025-03-01T07:05:25.879392+00:00
# Runnable[3s]: starts at 2025-03-01T07:05:25.879804+00:00
# Runnable[2s]: ends at 2025-03-01T07:05:27.881998+00:00
# on end callback starts at 2025-03-01T07:05:27.882360+00:00
# Runnable[3s]: ends at 2025-03-01T07:05:28.881737+00:00
# on end callback starts at 2025-03-01T07:05:28.882428+00:00
# on end callback ends at 2025-03-01T07:05:29.883893+00:00
# on end callback ends at 2025-03-01T07:05:30.884831+00:00
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="on_start"></span>`on_start` | `AsyncListener \| None` | 否 | 在 `Runnable` 开始运行前异步调用，并传入 `Run` 对象。 默认值：`None`。 |
| <span id="on_end"></span>`on_end` | `AsyncListener \| None` | 否 | 在 `Runnable` 运行结束后异步调用，并传入 `Run` 对象。 默认值：`None`。 |
| <span id="on_error"></span>`on_error` | `AsyncListener \| None` | 否 | 在 `Runnable` 抛出异常时异步调用，并传入 `Run` 对象。 默认值：`None`。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

已绑定这些监听器的新 `Runnable`。
