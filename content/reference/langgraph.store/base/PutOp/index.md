---
source: https://reference.langchain.com/python/langgraph.store/base/PutOp/index
title: index
kind: attribute
descriptionZh: 控制哪些字段建立索引，以便通过搜索找到此条目。
qualifiedName: langgraph.store.base.PutOp.index
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/__init__.py#L490
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

所属类型：[`PutOp`](https://reference.langchain.com/python/langgraph.store/base/PutOp#member-index-3)。

## 定义 {#signature}

```python
index: Literal[False] | list[str] | None = None
```

## 说明 {#description}

控制哪些字段建立索引，以便通过搜索找到此条目。

- `None`：使用存储的默认索引配置（如果已配置）。默认配置通常会为整个条目生成嵌入向量。
- `False`：不为此条目建立索引。
- `list[str]`：指定要建立索引的 JSON 路径。

无论是否建立索引，都能用 `get()` 直接读取此条目。如果存储实现支持向量相似度搜索，则可通过自然语言查询已索引的字段。

路径写法：

- 顶层字段：`"field"`。
- 嵌套字段：`"parent.child.grandchild"`。
- 数组中指定位置的元素：`"array[0]"`。
- 数组的最后一个元素：`"array[-1]"`。
- 数组的所有元素，逐个取值：`"array[*]"`。

```python
[
    "metadata.title",                    # Nested field access
    "context[*].content",                # Index content from all context as separate vectors
    "authors[0].name",                   # First author's name
    "revisions[-1].changes",             # Most recent revision's changes
    "sections[*].paragraphs[*].text",    # All text from all paragraphs in all sections
    "metadata.tags[*]",                  # All tags in metadata
]
```
