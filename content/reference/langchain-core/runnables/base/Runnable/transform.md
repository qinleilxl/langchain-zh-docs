---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform
title: transform
kind: method
descriptionZh: 将输入流转换成输出流。
qualifiedName: langchain_core.runnables.base.Runnable.transform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1824
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将输入流转换成输出流。

`transform` 的默认实现先缓冲输入，再调用 `astream`。

如果子类能在输入尚未产生完毕时开始输出，则须重写此方法。

## 签名 {#signature}

```python
def transform(self, input: Iterator[Input], config: RunnableConfig | None=None, **kwargs: Any | None) -> Iterator[Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Iterator[Input]` | 是 | 迭代器，依次提供传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 此 `Runnable` 使用的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |

固定版本的实现会先缓冲输入，再同步调用 `stream`。上游文档说明提到的 `astream` 是异步方法，此处以源码行为为准。

## 生成值 {#yields}

生成此 `Runnable` 的输出。
