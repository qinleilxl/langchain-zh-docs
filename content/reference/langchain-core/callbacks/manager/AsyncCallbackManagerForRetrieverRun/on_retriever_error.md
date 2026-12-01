---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForRetrieverRun/on_retriever_error"
title: "on_retriever_error"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManagerForRetrieverRun.on_retriever_error"
descriptionZh: "检索器运行出错时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1337"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器运行出错时调用。

## 签名 {#signature}

```python
async def on_retriever_error(
    self,
    error: BaseException,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="error"></span>`error` | `BaseException` | 是 | 异常。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
