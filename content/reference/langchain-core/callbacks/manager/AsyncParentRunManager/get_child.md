---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncParentRunManager/get_child"
title: "get_child"
qualifiedName: "langchain_core.callbacks.manager.AsyncParentRunManager.get_child"
descriptionZh: "取得子级运行的回调管理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L673"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

取得子级运行的回调管理器。

## 签名 {#signature}

```python
def get_child(
    self,
    tag: str | None = None,
) -> AsyncCallbackManager:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="tag"></span>`tag` | `str \| None` | 否 | 用于子级回调管理器的标签。默认值：`None`。 |

## 返回值 {#returns}

`AsyncCallbackManager`

子级回调管理器。
