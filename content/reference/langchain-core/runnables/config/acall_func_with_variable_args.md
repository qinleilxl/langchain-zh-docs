---
source: https://reference.langchain.com/python/langchain-core/runnables/config/acall_func_with_variable_args
title: acall_func_with_variable_args
kind: function
descriptionZh: 异步调用可接收 `run_manager`、`config` 或两者的函数。
qualifiedName: langchain_core.runnables.config.acall_func_with_variable_args
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L529
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步调用可接收 `run_manager`、`config` 或两者的函数。

## 签名 {#signature}

```python
def acall_func_with_variable_args(func: Callable[[Input], Awaitable[Output]] | Callable[[Input, RunnableConfig], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]], input: Input, config: RunnableConfig, run_manager: AsyncCallbackManagerForChainRun | None=None, **kwargs: Any) -> Awaitable[Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[[Input], Awaitable[Output]] \| Callable[[Input, RunnableConfig], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]]` | 是 | 要调用的函数。 |
| <span id="input"></span>`input` | `Input` | 是 | 传给函数的输入。 |
| <span id="config"></span>`config` | `RunnableConfig` | 是 | 要传给函数的配置。 |
| <span id="run_manager"></span>`run_manager` | `AsyncCallbackManagerForChainRun \| None` | 否 | 要传给函数的运行管理器。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 要传给函数的关键字参数。 |

## 返回值 {#returns}

`Awaitable[Output]`

函数的输出。
