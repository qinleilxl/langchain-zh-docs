---
source: https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor
title: run_in_executor
kind: function
descriptionZh: 在执行器中运行函数。
qualifiedName: langchain_core.runnables.config.run_in_executor
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L678
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在执行器中运行函数。

## 签名 {#signature}

```python
async def run_in_executor(executor_or_config: Executor | RunnableConfig | None, func: Callable[P, T], *args: P.args, **kwargs: P.kwargs) -> T:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="executor_or_config"></span>`executor_or_config` | `Executor \| RunnableConfig \| None` | 是 | 要使用的执行器或配置。 |
| <span id="func"></span>`func` | `Callable[P, T]` | 是 | 要运行的函数。 |
| <span id="args"></span>`*args` | `P.args` | 否 | 传给函数的位置参数。 |
| <span id="kwargs"></span>`**kwargs` | `P.kwargs` | 否 | 传给函数的关键字参数。 |

## 返回值 {#returns}

`T`

函数的输出。
