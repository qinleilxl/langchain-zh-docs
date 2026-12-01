---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks
title: with_fallbacks
kind: method
descriptionZh: 向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
qualifiedName: langchain_core.runnables.base.Runnable.with_fallbacks
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2243
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

向 `Runnable` 添加后备组件，并返回新的 `Runnable`。

新的 `Runnable` 会先尝试原始组件；如果失败，就按顺序尝试各后备组件。

## 签名 {#signature}

```python
def with_fallbacks(self, fallbacks: Sequence[Runnable[Input, Output]], *, exceptions_to_handle: tuple[type[BaseException], ...]=(Exception,), exception_key: str | None=None) -> RunnableWithFallbacksT[Input, Output]:
    ...
```

## 说明 {#description}

**示例：**

```python
from typing import Iterator

from langchain_core.runnables import RunnableGenerator

def _generate_immediate_error(input: Iterator) -> Iterator[str]:
    raise ValueError()
    yield ""

def _generate(input: Iterator) -> Iterator[str]:
    yield from "foo bar"

runnable = RunnableGenerator(_generate_immediate_error).with_fallbacks(
    [RunnableGenerator(_generate)]
)
print("".join(runnable.stream({})))  # foo bar
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="fallbacks"></span>`fallbacks` | `Sequence[Runnable[Input, Output]]` | 是 | 原 `Runnable` 执行失败时要尝试的后备组件序列。 |
| <span id="exceptions_to_handle"></span>`exceptions_to_handle` | `tuple[type[BaseException], ...]` | 否 | 要处理的异常类型元组。 默认值：`(Exception,)`。 |
| <span id="exception_key"></span>`exception_key` | `str \| None` | 否 | 若为字符串，则将已处理的异常以该字符串为键传入后备组件的输入。若为 `None`，则不传入异常。启用该选项时，原 `Runnable` 及其后备组件都必须能接收字典输入。 默认值：`None`。 |
| `fallbacks` | `Sequence[Runnable[Input, Output]]` | 是 | 原 `Runnable` 执行失败时要尝试的后备组件序列。 |
| `exceptions_to_handle` | `tuple[type[BaseException], ...]` | 否 | 要处理的异常类型元组。 默认值：`(Exception,)`。 |
| `exception_key` | `str \| None` | 否 | 若为字符串，则将已处理的异常以该字符串为键传入后备组件的输入。若为 `None`，则不传入异常。启用该选项时，原 `Runnable` 及其后备组件都必须能接收字典输入。 默认值：`None`。 |

## 返回值 {#returns}

`RunnableWithFallbacksT[Input, Output]`

一个新的 `Runnable`，先尝试原组件，发生失败时再按顺序尝试各后备组件。
