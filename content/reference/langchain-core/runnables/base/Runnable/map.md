---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map
title: map
kind: method
descriptionZh: 返回一个新的 `Runnable`，将输入列表映射为输出列表。
qualifiedName: langchain_core.runnables.base.Runnable.map
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2220
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回一个新的 `Runnable`，将输入列表映射为输出列表。

对每个输入调用 `invoke`。

## 签名 {#signature}

```python
def map(self) -> Runnable[Sequence[Input], list[Output]]:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables import RunnableLambda

def _lambda(x: int) -> int:
    return x + 1

runnable = RunnableLambda(_lambda)
print(runnable.map().invoke([1, 2, 3]))  # [2, 3, 4]
```

## 返回值 {#returns}

`Runnable[Sequence[Input], list[Output]]`

一个将输入列表映射为输出列表的新 `Runnable`。
