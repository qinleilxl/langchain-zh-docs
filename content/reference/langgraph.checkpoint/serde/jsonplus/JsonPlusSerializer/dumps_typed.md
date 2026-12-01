---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/dumps_typed
title: dumps_typed
kind: method
descriptionZh: 序列化对象并返回格式标签和数据。
qualifiedName: langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer.dumps_typed
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/jsonplus.py#L280
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

序列化对象并返回格式标签和数据。

`None`、`bytes` 和 `bytearray` 使用各自的格式标签。其他对象优先用 MessagePack 编码；只有在启用备用方式且 MessagePack 编码失败时才改用 `pickle`。

## 签名 {#signature}

```python
dumps_typed(
    self,
    obj: Any,
) -> tuple[str, bytes]
```
