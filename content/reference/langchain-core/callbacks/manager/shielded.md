---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/shielded"
title: "shielded"
qualifiedName: "langchain_core.callbacks.manager.shielded"
descriptionZh: "保护可等待方法，使其不受等待方取消操作的影响。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L232"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保护可等待方法，使其不受等待方取消操作的影响。

## 签名 {#signature}

```python
def shielded(
    func: Func,
) -> Func:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Func` | 是 | 需要防止被取消的函数。 |

## 返回值 {#returns}

`Func`

受取消保护的函数。
