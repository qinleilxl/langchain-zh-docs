---
source: https://reference.langchain.com/python/langgraph/graph/_branch/BranchSpec/input_schema
title: input_schema
kind: attribute
descriptionZh: 条件分支路由函数使用的输入模式。
qualifiedName: langgraph.graph._branch.BranchSpec.input_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_branch.py#L86
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

路由函数的输入模式。启用 `BranchSpec.from_path()` 的 `infer_schema` 后，构造过程会尝试从路由函数第一个参数的类型注解推断该模式，无法推断时保持 `None`。

## 定义 {#signature}

```python
input_schema: type[Any] | None = None
```
