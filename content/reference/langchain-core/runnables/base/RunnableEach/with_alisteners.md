---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach/with_alisteners
title: with_alisteners
kind: method
descriptionZh: 为 `Runnable` 绑定异步生命周期监听器。
qualifiedName: langchain_core.runnables.base.RunnableEach.with_alisteners
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5804
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为 `Runnable` 绑定异步生命周期监听器。

返回一个新的 `Runnable`。

`Run` 对象包含本次运行的信息，包括 `id`、`type`、`input`、`output`、`error`、`start_time`、`end_time`，以及为运行添加的任何标签或元数据。

## 签名 {#signature}

```python
def with_alisteners(self, *, on_start: AsyncListener | None=None, on_end: AsyncListener | None=None, on_error: AsyncListener | None=None) -> RunnableEach[Input, Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="on_start"></span>`on_start` | `AsyncListener \| None` | 否 | 在 `Runnable` 开始运行前异步调用，并传入 `Run` 对象。 默认值：`None`。 |
| <span id="on_end"></span>`on_end` | `AsyncListener \| None` | 否 | 在 `Runnable` 运行结束后异步调用，并传入 `Run` 对象。 默认值：`None`。 |
| <span id="on_error"></span>`on_error` | `AsyncListener \| None` | 否 | 在 `Runnable` 抛出异常时异步调用，并传入 `Run` 对象。 默认值：`None`。 |

## 返回值 {#returns}

`RunnableEach[Input, Output]`

已绑定这些监听器的新 `Runnable`。
