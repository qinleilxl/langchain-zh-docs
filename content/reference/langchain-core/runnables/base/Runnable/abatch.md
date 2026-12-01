---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch
title: abatch
kind: method
descriptionZh: 默认通过 `asyncio.gather` 并发运行 `ainvoke`。
qualifiedName: langchain_core.runnables.base.Runnable.abatch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1130
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

默认通过 `asyncio.gather` 并发运行 `ainvoke`。

`batch` 的默认实现适用于以 I/O 为主的 Runnable。

如果子类能以更高的效率执行批处理，例如底层 API 支持批量调用，则须重写此方法。

## 签名 {#signature}

```python
async def abatch(self, inputs: list[Input], config: RunnableConfig | list[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> list[Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="inputs"></span>`inputs` | `list[Input]` | 是 | 要传给 `Runnable` 的输入列表。 |
| <span id="config"></span>`config` | `RunnableConfig \| list[RunnableConfig] \| None` | 否 | 调用 `Runnable` 时使用的配置。标准键包括用于追踪的 `'tags'` 和 `'metadata'`，以及限制并发量的 `'max_concurrency'`。其他键见 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。 默认值：`None`。 |
| <span id="return_exceptions"></span>`return_exceptions` | `bool` | 否 | 是否将异常作为结果返回，而不抛出。 默认值：`False`。 |
| <span id="kwargs"></span>`**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 返回值 {#returns}

`list[Output]`

`Runnable` 的输出列表。
