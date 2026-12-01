---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/add_metadata"
title: "add_metadata"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.add_metadata"
descriptionZh: "向回调管理器添加元数据。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1197"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向回调管理器添加元数据。

## 签名 {#signature}

```python
def add_metadata(
    self,
    metadata: dict[str, Any],
    inherit: bool = True,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="metadata"></span>`metadata` | `dict[str, Any]` | 是 | 要添加的元数据。 |
| <span id="inherit"></span>`inherit` | `bool` | 否 | 是否让子级运行继承这些元数据。默认值：`True`。 |
