---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch
title: batch
kind: method
descriptionZh: 对一批输入并行执行 Runnable 并返回输出列表。
qualifiedName: langchain_core.runnables.base.Runnable.batch
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L995
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

默认在线程池里并行执行 `invoke`，适合以 I/O 为主的任务。底层服务提供专用批处理接口时，子类应重写此方法以提高效率。

## 签名 {#signature}

```python
batch(
    self,
    inputs: list[Input],
    config: RunnableConfig | list[RunnableConfig] | None = None,
    *,
    return_exceptions: bool = False,
    **kwargs: Any | None,
) -> list[Output]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `inputs` | `list[Input]` | 是 | 传给 `Runnable` 的一组输入。 |
| `config` | `RunnableConfig \| list[RunnableConfig] \| None` | 否 | 执行配置。可用 `tags` 和 `metadata` 记录追踪信息，用 `max_concurrency` 限制并发。可为整个批次配置一次，或为各输入提供对应的配置。 默认： `None`。 |
| `return_exceptions` | `bool` | 否 | 是否把异常作为结果返回，而不是抛出。 默认： `False`。 |
| `**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 返回值 {#returns}

`list[Output]`

按输入顺序返回输出列表。
