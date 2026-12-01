---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed
title: abatch_as_completed
kind: method
descriptionZh: 对一组输入并发调用 `ainvoke`。
qualifiedName: langchain_core.runnables.base.Runnable.abatch_as_completed
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1198
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对一组输入并发调用 `ainvoke`。

各调用完成时立即生成相应结果。

## 签名 {#signature}

```python
@overload
def abatch_as_completed(self, inputs: Sequence[Input], config: RunnableConfig | Sequence[RunnableConfig] | None=None, *, return_exceptions: Literal[False]=False, **kwargs: Any | None) -> AsyncIterator[tuple[int, Output]]:
    ...

@overload
def abatch_as_completed(self, inputs: Sequence[Input], config: RunnableConfig | Sequence[RunnableConfig] | None=None, *, return_exceptions: Literal[True], **kwargs: Any | None) -> AsyncIterator[tuple[int, Output | Exception]]:
    ...

async def abatch_as_completed(self, inputs: Sequence[Input], config: RunnableConfig | Sequence[RunnableConfig] | None=None, *, return_exceptions: bool=False, **kwargs: Any | None) -> AsyncIterator[tuple[int, Output | Exception]]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="inputs"></span>`inputs` | `Sequence[Input]` | 是 | 要传给 `Runnable` 的输入列表。 |
| <span id="config"></span>`config` | `RunnableConfig \| Sequence[RunnableConfig] \| None` | 否 | 调用 `Runnable` 时使用的配置。标准键包括用于追踪的 `'tags'` 和 `'metadata'`，以及限制并发量的 `'max_concurrency'`。其他键见 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。 默认值：`None`。 |
| <span id="return_exceptions"></span>`return_exceptions` | `bool` | 否 | 是否将异常作为结果返回，而不抛出。 默认值：`False`。 |
| <span id="kwargs"></span>`**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 生成值 {#yields}

每一项是一个二元组，依次为输入的原始索引和对应输出。如果设置了 `return_exceptions=True`，抛出的异常也会作为输出返回。
