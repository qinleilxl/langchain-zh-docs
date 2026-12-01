---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/get_function_first_arg_dict_keys
title: get_function_first_arg_dict_keys
kind: function
descriptionZh: 如果函数的第一个参数按字典使用，获取访问到的键。
qualifiedName: langchain_core.runnables.utils.get_function_first_arg_dict_keys
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L369
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

如果函数的第一个参数按字典使用，获取访问到的键。

## 签名 {#signature}

```python
def get_function_first_arg_dict_keys(func: Callable[..., Any]) -> list[str] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[..., Any]` | 是 | 要检查的目标函数。 |

## 返回值 {#returns}

`list[str] | None`

如果第一个参数按字典使用，返回访问到的键；否则返回 `None`。
