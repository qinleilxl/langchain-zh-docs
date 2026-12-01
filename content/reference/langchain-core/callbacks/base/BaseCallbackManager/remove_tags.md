---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_tags"
title: "remove_tags"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.remove_tags"
descriptionZh: "从回调管理器移除标签。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1185"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从回调管理器移除标签。

## 签名 {#signature}

```python
def remove_tags(
    self,
    tags: list[str],
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="tags"></span>`tags` | `list[str]` | 是 | 要移除的标签。 |
