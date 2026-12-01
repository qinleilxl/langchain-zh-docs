---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/jsonplus/JsonPlusSerializer/with_msgpack_allowlist
title: with_msgpack_allowlist
kind: method
descriptionZh: 将补充条目合并到 MessagePack 允许名单，并返回采用合并结果的序列化器。
qualifiedName: langgraph.checkpoint.serde.jsonplus.JsonPlusSerializer.with_msgpack_allowlist
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/jsonplus.py#L150
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将补充条目合并到 MessagePack 允许名单，并返回采用合并结果的序列化器。

不会修改当前实例。如果合并没有产生变化，或当前配置不采用逐项允许名单，则返回原实例。

## 签名 {#signature}

```python
with_msgpack_allowlist(
    self,
    extra_allowlist: Iterable[tuple[str, ...] | type],
) -> JsonPlusSerializer
```
