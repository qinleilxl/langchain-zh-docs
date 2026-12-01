---
source: https://reference.langchain.com/python/langgraph.store/base/PutOp/value
title: value
kind: attribute
descriptionZh: 要存储的数据。
qualifiedName: langgraph.store.base.PutOp.value
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L476
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp#member-value-2)。

## 定义 {#signature}

```python
value: Mapping[str, Any] | None
```

## 说明 {#description}

要存储的数据。键必须为字符串，值必须可以序列化为 JSON。设为 `None` 表示删除条目。

值的结构示例：

```python
{
    "field1": "string value",
    "field2": 123,
    "nested": {"can": "contain", "any": "serializable data"}
}
```
