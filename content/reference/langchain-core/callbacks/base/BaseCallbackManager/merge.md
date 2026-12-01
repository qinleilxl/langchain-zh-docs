---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/merge"
title: "merge"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.merge"
descriptionZh: "将当前回调管理器与另一个回调管理器合并。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1051"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将当前回调管理器与另一个回调管理器合并。

子类可以重写此方法。

主要由 `merge_configs` 在内部调用。

## 签名 {#signature}

```python
def merge(
    self,
    other: BaseCallbackManager,
) -> Self:
    ...
```

## 说明 {#description}

**示例**

```python
# Merging two callback managers`
from langchain_core.callbacks.manager import (
    CallbackManager,
    trace_as_chain_group,
)
from langchain_core.callbacks.stdout import StdOutCallbackHandler

manager = CallbackManager(handlers=[StdOutCallbackHandler()], tags=["tag2"])
with trace_as_chain_group("My Group Name", tags=["tag1"]) as group_manager:
    merged_manager = group_manager.merge(manager)
    print(merged_manager.handlers)
    # [
    #    <langchain_core.callbacks.stdout.StdOutCallbackHandler object at ...>,
    #    <langchain_core.callbacks.streaming_stdout.StreamingStdOutCallbackHandler object at ...>,
    # ]

    print(merged_manager.tags)
    #    ['tag2', 'tag1']
```

## 返回值 {#returns}

`Self`

合并后的回调管理器，类型与当前对象相同。

合并时会分别对处理器和标签去重，顺序不保证。如果两边的元数据使用同一个键，则以另一个管理器的值为准。
