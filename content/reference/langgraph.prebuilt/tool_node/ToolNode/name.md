---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolNode/name
title: name
kind: attribute
descriptionZh: 工具节点的名称。
qualifiedName: langgraph.prebuilt.tool_node.ToolNode.name
status: translated
version: 1.1.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/langgraph/prebuilt/tool_node.py#L749
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/LICENSE
---

默认名称为 `'tools'`。构造 `ToolNode` 时，可指定其他名称供调试和可视化使用。 参考页当前链接的 1.1.2 源码将该字段标注为 `str | None`；页面版本标签所示的 1.1.1 源码则标注为 `str`。两版构造函数的 `name` 参数都仍为 `str`，默认值都是 `"tools"`。

## 签名 {#signature}

```python
name: str | None = 'tools'
```

参见 [`ToolNode`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolNode)。
