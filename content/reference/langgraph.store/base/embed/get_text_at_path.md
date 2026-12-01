---
source: https://reference.langchain.com/python/langgraph.store/base/embed/get_text_at_path
title: get_text_at_path
kind: function
descriptionZh: 按路径表达式或已拆分的路径从对象中提取文本。
qualifiedName: langgraph.store.base.embed.get_text_at_path
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L233
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

按路径表达式或已拆分的路径从对象中提取文本。

## 签名 {#signature}

```python
get_text_at_path(obj: Any, path: str | list[str]) -> list[str]
```

支持的路径形式：

- 简单路径：`field1.field2`。
- 数组下标：`[0]`、`[*]`、`[-1]`。
- 通配符：`*`。
- 选择多个字段：`{field1,field2}`。
- 多字段选择中包含嵌套路径：`{field1,nested.field2}`。

## 参数 {#parameters}

- <span id="obj"></span>`obj`（`Any`）：要提取文本的对象。
- <span id="path"></span>`path`（`str | list[str]`）：字段路径表达式，或已通过 `tokenize_path()` 拆分的路径。

## 返回值 {#returns}

`list[str]`：按路径返回匹配的文本片段列表。
