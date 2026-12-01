---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager/remove_handler"
title: "remove_handler"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackManager.remove_handler"
descriptionZh: "从回调管理器移除一个处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L1127"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从回调管理器移除一个处理器。

## 签名 {#signature}

```python
def remove_handler(
    self,
    handler: BaseCallbackHandler,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="handler"></span>`handler` | `BaseCallbackHandler` | 是 | 要移除的处理器。 |
