---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool
title: as_tool
kind: method
descriptionZh: 从 `Runnable` 创建 `BaseTool`。
qualifiedName: langchain_core.runnables.base.Runnable.as_tool
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L2726
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从 `Runnable` 创建 `BaseTool`。

`as_tool` 使用 `Runnable` 提供的名称、描述和 `args_schema` 实例化 `BaseTool`。可推断时，通过 `runnable.get_input_schema` 得到参数模式。

也可通过 `args_schema` 直接指定模式，例如 Runnable 接受字典输入，但未为各个键声明类型。

如果只需指定必填参数和各自的类型，可以传入 `arg_types`。

## 签名 {#signature}

```python
def as_tool(self, args_schema: type[BaseModel] | None=None, *, name: str | None=None, description: str | None=None, arg_types: dict[str, type] | None=None) -> BaseTool:
    ...
```

## 说明 {#description}

**输入为 `TypedDict`**

```python
from typing_extensions import TypedDict
from langchain_core.runnables import RunnableLambda

class Args(TypedDict):
    a: int
    b: list[int]

def f(x: Args) -> str:
    return str(x["a"] * max(x["b"]))

runnable = RunnableLambda(f)
as_tool = runnable.as_tool()
as_tool.invoke({"a": 3, "b": [1, 2]})
```

**输入为 `dict`，用 `args_schema` 指定模式**

```python
from typing import Any
from pydantic import BaseModel, Field
from langchain_core.runnables import RunnableLambda

def f(x: dict[str, Any]) -> str:
    return str(x["a"] * max(x["b"]))

class FSchema(BaseModel):
    """Apply a function to an integer and list of integers."""

    a: int = Field(..., description="Integer")
    b: list[int] = Field(..., description="List of ints")

runnable = RunnableLambda(f)
as_tool = runnable.as_tool(FSchema)
as_tool.invoke({"a": 3, "b": [1, 2]})
```

**输入为 `dict`，用 `arg_types` 指定模式**

```python
from typing import Any
from langchain_core.runnables import RunnableLambda

def f(x: dict[str, Any]) -> str:
    return str(x["a"] * max(x["b"]))

runnable = RunnableLambda(f)
as_tool = runnable.as_tool(arg_types={"a": int, "b": list[int]})
as_tool.invoke({"a": 3, "b": [1, 2]})
```

**输入为 `str`**

```python
from langchain_core.runnables import RunnableLambda

def f(x: str) -> str:
    return x + "a"

def g(x: str) -> str:
    return x + "z"

runnable = RunnableLambda(f) | g
as_tool = runnable.as_tool()
as_tool.invoke("b")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="args_schema"></span>`args_schema` | `type[BaseModel] \| None` | 否 | 工具的参数模式。 默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 工具名称。 默认值：`None`。 |
| <span id="description"></span>`description` | `str \| None` | 否 | 工具描述。 默认值：`None`。 |
| <span id="arg_types"></span>`arg_types` | `dict[str, type] \| None` | 否 | 以参数名为键、参数类型为值的字典。 默认值：`None`。 |

## 返回值 {#returns}

`BaseTool`

一个 `BaseTool` 实例。
