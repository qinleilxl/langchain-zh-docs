---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform
title: atransform
kind: method
descriptionZh: 将输入流转换成输出流。
qualifiedName: langchain_core.runnables.base.Runnable.atransform
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1863
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将输入流转换成输出流。

`atransform` 的默认实现先缓冲输入，再调用 `astream`。

如果子类能在输入尚未产生完毕时开始输出，则须重写此方法。

## 签名 {#signature}

```python
async def atransform(self, input: AsyncIterator[Input], config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `AsyncIterator[Input]` | 是 | 异步迭代器，依次提供传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 此 `Runnable` 使用的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 生成值 {#yields}

生成此 `Runnable` 的输出。
