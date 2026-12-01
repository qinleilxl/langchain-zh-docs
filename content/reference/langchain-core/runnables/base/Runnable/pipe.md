---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe
title: pipe
kind: method
descriptionZh: 将多个 `Runnable` 串联起来。
qualifiedName: langchain_core.runnables.base.Runnable.pipe
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L788
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将多个 `Runnable` 串联起来。

把此 `Runnable` 与其他类似 Runnable 的对象组合成一个 `RunnableSequence`。

等价于 `RunnableSequence(self, *others)` 或 `self | others[0] | ...`。

## 签名 {#signature}

```python
def pipe(self, *others: Runnable[Any, Other] | Callable[[Any], Other], name: str | None=None) -> RunnableSerializable[Input, Other]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import RunnableLambda

def add_one(x: int) -> int:
    return x + 1

def mul_two(x: int) -> int:
    return x * 2

runnable_1 = RunnableLambda(add_one)
runnable_2 = RunnableLambda(mul_two)
sequence = runnable_1.pipe(runnable_2)
# Or equivalently:
# sequence = runnable_1 | runnable_2
# sequence = RunnableSequence(first=runnable_1, last=runnable_2)
sequence.invoke(1)
await sequence.ainvoke(1)
# -> 4

sequence.batch([1, 2, 3])
await sequence.abatch([1, 2, 3])
# -> [4, 6, 8]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="others"></span>`*others` | `Runnable[Any, Other] \| Callable[[Any], Other]` | 否 | 要一起组合的其他 `Runnable` 或类似 Runnable 的对象。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 组合所得 `RunnableSequence` 的可选名称。 默认值：`None`。 |

## 返回值 {#returns}

`RunnableSerializable[Input, Other]`

一个新的 `Runnable`。
