---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/config
title: config
kind: attribute
descriptionZh: 当前工具调用的 Runnable 配置。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.config
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1758
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

这份 `RunnableConfig` 随当前工具调用一起注入，可用于读取本次执行的标签或运行配置中的其他信息；它与运行时上下文 `context` 是不同字段。

## 签名 {#signature}

```python
config: RunnableConfig
```

参见 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。
