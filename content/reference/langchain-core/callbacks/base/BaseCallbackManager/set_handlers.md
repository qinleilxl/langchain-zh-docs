---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handlers"
title: "set_handlers"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.set_handlers"
descriptionZh: "将指定列表设为回调管理器的全部处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1138"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将指定列表设为回调管理器的全部处理器。

## 签名 {#signature}

```python
def set_handlers(
    self,
    handlers: list[BaseCallbackHandler],
    inherit: bool = True,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="handlers"></span>`handlers` | `list[BaseCallbackHandler]` | 是 | 要设置的处理器列表。 |
| <span id="inherit"></span>`inherit` | `bool` | 否 | 是否让子级运行继承这些处理器。默认值：`True`。 |
