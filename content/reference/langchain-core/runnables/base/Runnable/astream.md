---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream
title: astream
kind: method
descriptionZh: `astream` 的默认实现调用 `ainvoke`。
qualifiedName: langchain_core.runnables.base.Runnable.astream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1279
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`astream` 的默认实现调用 `ainvoke`。

如果子类支持流式输出，须重写此方法。

## 签名 {#signature}

```python
async def astream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Input` | 是 | 传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 此 `Runnable` 使用的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any \| None` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 生成值 {#yields}

生成此 `Runnable` 的输出。
