---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolNode/tools_by_name
title: tools_by_name
kind: property
descriptionZh: 从工具名称映射到 BaseTool 实例。
qualifiedName: langgraph.prebuilt.tool_node.ToolNode.tools_by_name
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L797
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

该只读属性返回以工具名称为键、已注册的 `BaseTool` 实例为值的字典。传给节点的普通函数会先转换为工具，再按工具名注册。

## 签名 {#signature}

```python
tools_by_name: dict[str, BaseTool]
```

参见 [`ToolNode`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolNode)。
