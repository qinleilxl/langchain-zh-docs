---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/store
title: store
kind: attribute
descriptionZh: 工具执行时可访问的持久化存储。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime.store
status: translated
version: 1.1.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1761
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

有配置持久化存储时，和图的 `Runtime` 共享该 `BaseStore` 实例；未配置时，该字段为 `None`。

## 签名 {#signature}

```python
store: BaseStore | None
```

参见 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime)。
