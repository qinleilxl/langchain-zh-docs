---
source: https://reference.langchain.com/python/langchain-core/tools/simple/Tool/from_function
title: from_function
kind: method
descriptionZh: 用同步函数或协程函数创建单输入工具。
qualifiedName: langchain_core.tools.simple.Tool.from_function
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/simple.py#L168
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从函数创建工具。

## 签名 {#signature}

```python
def from_function(
    cls,
    func: Callable[..., Any] | None,
    name: str,
    description: str,
    return_direct: bool = False,
    args_schema: ArgsSchema | None = None,
    coroutine: Callable[..., Awaitable[Any]] | None = None,
    **kwargs: Any,
) -> Tool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="func"></span>`func` | `Callable[..., Any] \| None` | 是 | 用于创建工具的同步函数。 |
| <span id="name"></span>`name` | `str` | 是 | 工具名称。 |
| <span id="description"></span>`description` | `str` | 是 | 工具描述。 |
| <span id="return_direct"></span>`return_direct` | `bool` | 否 | 是否直接返回输出。默认值：`False`。 |
| <span id="args_schema"></span>`args_schema` | `ArgsSchema \| None` | 否 | 工具输入参数的模式。默认值：`None`。 |
| <span id="coroutine"></span>`coroutine` | `Callable[..., Awaitable[Any]] \| None` | 否 | 用于异步执行的协程函数。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给工具的其他关键字参数。 |

## 返回值 {#returns}

`Tool`

生成的工具。

## 异常 {#raises}

- `ValueError`：既未提供同步函数 `func`，也未提供异步函数 `coroutine`。
