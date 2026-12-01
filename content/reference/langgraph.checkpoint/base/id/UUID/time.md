---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/id/UUID/time
title: time
kind: property
descriptionZh: 按 UUID 版本解码时间字段。
qualifiedName: langgraph.checkpoint.base.id.UUID.time
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/id.py#L61
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

按 UUID 版本解码时间字段。

版本 6 按重排后的 UUIDv1 时间字段提取值，版本 7 读取高位的毫秒时间戳，版本 8 将毫秒字段与子秒字段换算为纳秒；其他版本沿用标准库实现。

## 签名 {#signature}

```python
time: int
```
