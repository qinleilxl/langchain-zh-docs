---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_tags"
title: "add_tags"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.add_tags"
descriptionZh: "向回调管理器添加标签。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1167"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向回调管理器添加标签。

## 签名 {#signature}

```python
def add_tags(
    self,
    tags: list[str],
    inherit: bool = True,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="tags"></span>`tags` | `list[str]` | 是 | 要添加的标签。 |
| <span id="inherit"></span>`inherit` | `bool` | 否 | 是否让子级运行继承这些标签。默认值：`True`。 |
