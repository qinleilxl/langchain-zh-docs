---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForChainGroup/on_chain_end"
title: "on_chain_end"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManagerForChainGroup.on_chain_end"
descriptionZh: "正在跟踪的链组运行结束时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2349"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

正在跟踪的链组运行结束时调用。

## 签名 {#signature}

```python
async def on_chain_end(
    self,
    outputs: dict[str, Any] | Any,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="outputs"></span>`outputs` | `dict[str, Any] \| Any` | 是 | 链的输出。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
