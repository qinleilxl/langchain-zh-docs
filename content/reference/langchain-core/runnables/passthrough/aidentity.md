---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/aidentity
title: aidentity
kind: function
descriptionZh: 原样返回输入的异步恒等函数。
qualifiedName: langchain_core.runnables.passthrough.aidentity
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L62
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

原样返回输入的异步恒等函数。

## 签名 {#signature}

```python
async def aidentity(x: Other) -> Other:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="x"></span>`x` | `Other` | 是 | 函数的输入值。 |

## 返回值 {#returns}

`Other`

与输入相同的输出值。
