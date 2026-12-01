---
source: https://reference.langchain.com/python/langgraph.checkpoint/serde/_msgpack/AllowedMsgpackModules
title: AllowedMsgpackModules
kind: alias
descriptionZh: MessagePack 允许名单的数据类型：元素可以是类对象，也可以是由模块路径和符号名组成的字符串元组。
qualifiedName: langgraph.checkpoint.serde._msgpack.AllowedMsgpackModules
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/serde/_msgpack.py#L97
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

MessagePack 允许名单的数据类型：元素可以是类对象，也可以是由模块路径和符号名组成的字符串元组。

## 定义 {#signature}

```python
AllowedMsgpackModules = Iterable[tuple[str, ...] | type]
```
