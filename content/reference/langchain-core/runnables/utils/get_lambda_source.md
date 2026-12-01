---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/get_lambda_source
title: get_lambda_source
kind: function
descriptionZh: 获取 lambda 函数的源代码。
qualifiedName: langchain_core.runnables.utils.get_lambda_source
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L388
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取 lambda 函数的源代码。

## 签名 {#signature}

```python
def get_lambda_source(func: Callable[..., Any]) -> str | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[..., Any]` | 是 | 可能为 lambda 函数的可调用对象。 |

## 返回值 {#returns}

`str | None`

此 lambda 函数的源代码。
