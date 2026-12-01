---
source: https://reference.langchain.com/python/langgraph.store/base/embed/tokenize_path
title: tokenize_path
kind: function
descriptionZh: 将字段路径拆分成多个组成部分。
qualifiedName: langgraph.store.base.embed.tokenize_path
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/embed.py#L336
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将字段路径拆分成多个组成部分。

## 签名 {#signature}

```python
tokenize_path(path: str) -> list[str]
```

支持的路径形式：

- 简单路径：`field1.field2`。
- 数组下标：`[0]`、`[*]`、`[-1]`。
- 通配符：`*`。
- 选择多个字段：`{field1,field2}`。

## 返回值 {#returns}

`list[str]`：返回拆分后的路径片段列表。
