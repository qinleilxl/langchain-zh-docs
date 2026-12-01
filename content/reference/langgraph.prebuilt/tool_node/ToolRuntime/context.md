---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/context
title: context
kind: attribute
descriptionZh: 当前工具调用所在的运行时上下文。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.context
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1757
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

`ContextT` 是图所使用的上下文类型。工具通过 `runtime.context` 读取运行时上下文；这个值与图运行时 `Runtime` 共享。

## 签名 {#signature}

```python
context: ContextT
```

参见 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。
