---
source: https://reference.langchain.com/python/langchain-core/tools/base/InjectedToolCallId
title: InjectedToolCallId
kind: class
descriptionZh: 标记由运行时注入工具调用 ID 的参数。
qualifiedName: langchain_core.tools.base.InjectedToolCallId
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L1757
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于注入工具调用 ID 的注解。

使用此注解标记应在运行时接收工具调用 ID 的参数。

```python
from typing import Annotated
from langchain_core.messages import ToolMessage
from langchain_core.tools import tool, InjectedToolCallId

@tool
def foo(
    x: int, tool_call_id: Annotated[str, InjectedToolCallId]
) -> ToolMessage:
    """Return x."""
    return ToolMessage(
        str(x),
        artifact=x,
        name="foo",
        tool_call_id=tool_call_id
    )
```

## 签名 {#signature}

```python
InjectedToolCallId()
```

## 继承关系 {#extends}

- `InjectedToolArg`

## 相关指南 {#related-docs}

- [子智能体](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents)
