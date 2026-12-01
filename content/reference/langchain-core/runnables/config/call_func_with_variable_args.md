---
source: https://reference.langchain.com/python/langchain-core/runnables/config/call_func_with_variable_args
title: call_func_with_variable_args
kind: function
descriptionZh: 调用可接收 `run_manager`、`config` 或两者的函数。
qualifiedName: langchain_core.runnables.config.call_func_with_variable_args
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L497
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

调用可接收 `run_manager`、`config` 或两者的函数。

## 签名 {#signature}

```python
def call_func_with_variable_args(func: Callable[[Input], Output] | Callable[[Input, RunnableConfig], Output] | Callable[[Input, CallbackManagerForChainRun], Output] | Callable[[Input, CallbackManagerForChainRun, RunnableConfig], Output], input: Input, config: RunnableConfig, run_manager: CallbackManagerForChainRun | None=None, **kwargs: Any) -> Output:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[[Input], Output] \| Callable[[Input, RunnableConfig], Output] \| Callable[[Input, CallbackManagerForChainRun], Output] \| Callable[[Input, CallbackManagerForChainRun, RunnableConfig], Output]` | 是 | 要调用的函数。 |
| <span id="input"></span>`input` | `Input` | 是 | 传给函数的输入。 |
| <span id="config"></span>`config` | `RunnableConfig` | 是 | 要传给函数的配置。 |
| <span id="run_manager"></span>`run_manager` | `CallbackManagerForChainRun \| None` | 否 | 要传给函数的运行管理器。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 要传给函数的关键字参数。 |

## 返回值 {#returns}

`Output`

函数的输出。
