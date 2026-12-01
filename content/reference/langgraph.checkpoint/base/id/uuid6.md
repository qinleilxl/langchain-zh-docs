---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/id/uuid6
title: uuid6
kind: function
descriptionZh: 生成 UUIDv6。
qualifiedName: langgraph.checkpoint.base.id.uuid6
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/id.py#L79
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

生成 UUIDv6。

UUIDv6 与 UUIDv1 的时间字段兼容，但重新排列了字段，有利于改善数据库中的数据局部性。使用旧版 UUIDv1 的系统可以考虑 UUIDv6；不依赖 UUIDv1 的系统宜考虑 UUIDv7。

未传入 `node` 时随机选择 48 位整数。传入 `clock_seq` 时以它为序列号，否则随机选择 14 位整数。

## 签名 {#signature}

```python
uuid6(node: int | None = None, clock_seq: int | None = None) -> UUID
```
