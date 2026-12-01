---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config
title: with_config
kind: method
descriptionZh: 将配置绑定到 `Runnable`，并返回新的 `Runnable`。
qualifiedName: langchain_core.runnables.base.Runnable.with_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1937
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将配置绑定到 `Runnable`，并返回新的 `Runnable`。

## 签名 {#signature}

```python
def with_config(self, config: RunnableConfig | None=None, **kwargs: Any) -> Runnable[Input, Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要绑定到 `Runnable` 的配置。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给 `Runnable` 的其他关键字参数。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

已绑定配置的新 `Runnable`。
