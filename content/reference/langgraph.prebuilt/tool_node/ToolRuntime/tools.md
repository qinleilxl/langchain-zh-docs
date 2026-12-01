---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/tools
title: tools
kind: attribute
descriptionZh: 当前执行环境提供的工具列表。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.tools
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1762
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

各项均为 `BaseTool` 实例。构造对象时未指定该值，则用 `list` 为这个实例创建空列表。

## 签名 {#signature}

```python
tools: list[BaseTool] = field(default_factory=list)
```

参见 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。
