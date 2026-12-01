---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name
title: get_name
kind: method
descriptionZh: 获取 `Runnable` 的名称。
qualifiedName: langchain_core.runnables.base.Runnable.get_name
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L334
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取 `Runnable` 的名称。

## 签名 {#signature}

```python
def get_name(self, suffix: str | None=None, *, name: str | None=None) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="suffix"></span>`suffix` | `str \| None` | 否 | 可选后缀，附加在名称末尾。 默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 可选名称，用于替代 `Runnable` 自己的名称。 默认值：`None`。 |

## 返回值 {#returns}

`str`

`Runnable` 的名称。
