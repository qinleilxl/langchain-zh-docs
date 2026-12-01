---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/set_handler"
title: "set_handler"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.set_handler"
descriptionZh: "将指定处理器设为回调管理器中唯一的处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将指定处理器设为回调管理器中唯一的处理器。

## 签名 {#signature}

```python
def set_handler(
    self,
    handler: BaseCallbackHandler,
    inherit: bool = True,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="handler"></span>`handler` | `BaseCallbackHandler` | 是 | 要设置的处理器。 |
| <span id="inherit"></span>`inherit` | `bool` | 否 | 是否让子级运行继承此处理器。默认值：`True`。 |
