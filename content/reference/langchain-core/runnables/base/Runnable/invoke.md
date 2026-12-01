---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke
title: invoke
kind: method
descriptionZh: 将单个输入转换为输出。
qualifiedName: langchain_core.runnables.base.Runnable.invoke
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L949
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将单个输入转换为输出。

## 签名 {#signature}

```python
@abstractmethod
def invoke(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any) -> Output:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Input` | 是 | 传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 调用 `Runnable` 时使用的配置。标准键包括用于追踪的 `'tags'` 和 `'metadata'`，以及限制并发量的 `'max_concurrency'`。其他键见 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)。 默认值：`None`。 |

## 返回值 {#returns}

`Output`

`Runnable` 的输出。
