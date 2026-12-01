---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/bind
title: bind
kind: method
descriptionZh: 给 `Runnable` 绑定更多关键字参数，并返回新的 `Runnable`。
qualifiedName: langchain_core.runnables.base.RunnableBinding.bind
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6417
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

给 `Runnable` 绑定更多关键字参数，并返回新的 `Runnable`。

## 签名 {#signature}

```python
def bind(self, **kwargs: Any) -> Runnable[Input, Output]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 要绑定到 `Runnable` 的关键字参数。 |

## 返回值 {#returns}

`Runnable[Input, Output]`

一个新的 `Runnable`，沿用原组件的类型和配置，并绑定新增的关键字参数。
