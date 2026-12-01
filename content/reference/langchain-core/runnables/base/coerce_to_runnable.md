---
source: https://reference.langchain.com/python/langchain-core/runnables/base/coerce_to_runnable
title: coerce_to_runnable
kind: function
descriptionZh: 将支持的可调用对象或映射包装为可运行组件。
qualifiedName: langchain_core.runnables.base.coerce_to_runnable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6627
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将类似 `Runnable` 的对象转换为 `Runnable`。

## 签名 {#signature}

```python
@overload
def coerce_to_runnable(thing: Runnable[Input, Output] | Callable[[Input], Output] | Callable[[Input], Awaitable[Output]] | Callable[[Iterator[Input]], Iterator[Output]] | Callable[[AsyncIterator[Input]], AsyncIterator[Output]] | _RunnableCallableSync[Input, Output] | _RunnableCallableAsync[Input, Output] | _RunnableCallableIterator[Input, Output] | _RunnableCallableAsyncIterator[Input, Output]) -> Runnable[Input, Output]:
    ...

@overload
def coerce_to_runnable(thing: Mapping[str, Any]) -> RunnableParallel[Input]:
    ...

def coerce_to_runnable(thing: RunnableLike[Input, Output]) -> Runnable[Input, Any]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="thing"></span>`thing` | `RunnableLike[Input, Output]` | 是 | 类似 `Runnable` 的对象。 |

## 返回值 {#returns}

`Runnable[Input, Any]`

一个 `Runnable`。
