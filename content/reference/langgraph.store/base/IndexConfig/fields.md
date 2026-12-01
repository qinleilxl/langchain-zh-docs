---
source: https://reference.langchain.com/python/langgraph.store/base/IndexConfig/fields
title: fields
kind: attribute
descriptionZh: 指定从条目的哪些字段提取文本以生成嵌入向量。
qualifiedName: langgraph.store.base.IndexConfig.fields
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L670
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`IndexConfig`](https://reference.langchain.com/python/langgraph.store/base/IndexConfig#member-fields-2)。

## 定义 {#signature}

```python
fields: list[str] | None
```

## 说明 {#description}

指定从条目的哪些字段提取文本以生成嵌入向量。路径采用 JSON 路径写法：

- `["$"]`：为整个 JSON 对象生成一个嵌入向量（默认）。
- `["field1", "field2"]`：为指定的顶层字段生成嵌入向量。
- `["parent.child"]`：用点号访问嵌套字段。
- `["array[*].field"]`：分别为每个数组元素的指定字段生成嵌入向量。

调用 `put()` 或 `aput()` 存储条目时，可传入 `index` 覆盖默认配置。条目不包含的字段会跳过；数组通配符会为匹配的元素分别生成嵌入向量，也支持 `"a.b[*].c.d"` 这样的多层路径。

```python
# Embed entire document (default)
fields=["$"]
    
# Embed specific fields
fields=["text", "summary"]
    
# Embed nested fields
fields=["metadata.title", "content.body"]
    
# Embed from arrays
fields=["messages[*].content"]  # Each message content separately
fields=["context[0].text"]      # First context item's text
```
