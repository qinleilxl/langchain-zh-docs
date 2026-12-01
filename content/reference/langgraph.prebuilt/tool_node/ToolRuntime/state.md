---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/state
title: state
kind: attribute
descriptionZh: 工具执行时可读取的当前图状态。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.state
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1756
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

图状态的类型由 `StateT` 决定。可通过 `runtime.state` 访问当前工具调用所在的图状态。

## 签名 {#signature}

```python
state: StateT
```

参见 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。
