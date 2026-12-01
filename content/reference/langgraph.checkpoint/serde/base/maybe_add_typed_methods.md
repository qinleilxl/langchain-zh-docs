---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/base/maybe_add_typed_methods
title: maybe_add_typed_methods
kind: function
descriptionZh: 为旧版序列化实现补上 loads_typed() 和 dumps_typed()，以便向后兼容。
qualifiedName: langgraph.checkpoint.serde.base.maybe_add_typed_methods
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/base.py#L40
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

为旧版序列化实现补上 `loads_typed()` 和 `dumps_typed()`，以便向后兼容。

如果 `serde` 已满足 `SerializerProtocol`，原样返回；否则返回一个包装 `serde` 的 `SerializerCompat`。

## 签名 {#signature}

```python
maybe_add_typed_methods(
    serde: SerializerProtocol | UntypedSerializerProtocol,
) -> SerializerProtocol
```
