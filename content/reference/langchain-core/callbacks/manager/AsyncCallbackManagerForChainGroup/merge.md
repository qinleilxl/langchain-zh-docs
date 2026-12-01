---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainGroup/merge"
title: "merge"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManagerForChainGroup.merge"
descriptionZh: "将链组的回调管理器与另一个回调管理器合并。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2287"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将链组的回调管理器与另一个回调管理器合并。

此方法重写基类的合并逻辑，以保留当前对象的父级运行管理器 `parent_run_manager`。

## 签名 {#signature}

```python
def merge(
    self: AsyncCallbackManagerForChainGroup,
    other: BaseCallbackManager,
) -> AsyncCallbackManagerForChainGroup:
    ...
```

## 说明 {#description}

**示例**

```python
# Merging two callback managers
from langchain_core.callbacks.manager import (
    CallbackManager,
    atrace_as_chain_group,
)
from langchain_core.callbacks.stdout import StdOutCallbackHandler

manager = CallbackManager(handlers=[StdOutCallbackHandler()], tags=["tag2"])
async with atrace_as_chain_group(
    "My Group Name", tags=["tag1"]
) as group_manager:
    merged_manager = group_manager.merge(manager)
    print(type(merged_manager))
    # <class 'langchain_core.callbacks.manager.AsyncCallbackManagerForChainGroup'>

    print(merged_manager.handlers)
    # [
    #    <langchain_core.callbacks.stdout.LangChainTracer object at ...>,
    #    <langchain_core.callbacks.streaming_stdout.StdOutCallbackHandler object at ...>,
    # ]

    print(merged_manager.tags)
    #    ['tag2', 'tag1']
```

## 返回值 {#returns}

`AsyncCallbackManagerForChainGroup`

当前 `AsyncCallbackManagerForChainGroup` 的副本，其中已合入另一个回调管理器的处理器、标签及其他数据。
