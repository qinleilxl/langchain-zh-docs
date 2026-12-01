---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/get_function_nonlocals
title: get_function_nonlocals
kind: function
descriptionZh: 获取函数所访问的非局部变量。
qualifiedName: langchain_core.runnables.utils.get_function_nonlocals
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L411
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取函数所访问的非局部变量。

## 签名 {#signature}

```python
def get_function_nonlocals(func: Callable[..., Any]) -> list[Any]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[..., Any]` | 是 | 要检查的目标函数。 |

## 返回值 {#returns}

`list[Any]`

此函数访问的非局部变量。
