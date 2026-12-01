---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/accepts_context
title: accepts_context
kind: function
descriptionZh: 检查可调用对象是否接收名为 `context` 的参数。
qualifiedName: langchain_core.runnables.utils.accepts_context
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L116
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查可调用对象是否接收名为 `context` 的参数。

## 签名 {#signature}

```python
def accepts_context(callable: Callable[..., Any]) -> bool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="callable"></span>`callable` | `Callable[..., Any]` | 是 | 要检查的可调用对象。 |

## 返回值 {#returns}

`bool`

接收 `context` 参数时返回 `True`，否则返回 `False`。
