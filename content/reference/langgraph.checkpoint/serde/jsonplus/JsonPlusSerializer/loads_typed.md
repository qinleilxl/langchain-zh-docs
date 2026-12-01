---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/loads_typed
title: loads_typed
kind: method
descriptionZh: 根据格式标签将数据还原为对象。
qualifiedName: langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer.loads_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/jsonplus.py#L295
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

根据格式标签将数据还原为对象。

支持 `null`、`bytes`、`bytearray`、`json` 和 `msgpack`；启用 `pickle_fallback` 后也支持 `pickle`。遇到未知或未启用的格式时抛出 `NotImplementedError`。

## 签名 {#signature}

```python
loads_typed(
    self,
    data: tuple[str, bytes],
) -> Any
```
