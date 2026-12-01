---
source: "https://reference.langchain.com/python/langchain/agents/factory/DYNAMIC_TOOL_ERROR_TEMPLATE"
title: "DYNAMIC_TOOL_ERROR_TEMPLATE"
kind: "constant"
descriptionZh: "中间件添加了智能体无法执行的工具时使用的错误消息模板。"
qualifiedName: "langchain.agents.factory.DYNAMIC_TOOL_ERROR_TEMPLATE"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py#L130"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

中间件添加了智能体无法执行的工具时使用的错误消息模板。

## 签名 {#signature}

```python
DYNAMIC_TOOL_ERROR_TEMPLATE = '\nMiddleware added tools that the agent doesn\'t know how to execute.\n\nUnknown tools: {unknown_tool_names}\nRegistered tools: {available_tool_names}\n\nThis happens when middleware modifies `request.tools` in `wrap_model_call` to include\ntools that weren\'t passed to `create_agent()`.\n\nHow to fix this:\n\nOption 1: Register tools at agent creation (recommended for most cases)\n    Pass the tools to `create_agent(tools=[...])` or set them on `middleware.tools`.\n    This makes tools available for every agent invocation.\n\nOption 2: Handle dynamic tools in middleware (for tools created at runtime)\n    Implement `wrap_tool_call` to execute tools that are added dynamically:\n\n    class MyMiddleware(AgentMiddleware):\n        def wrap_tool_call(self, request, handler):\n            if request.tool_call["name"] == "dynamic_tool":\n                # Execute the dynamic tool yourself or override with tool instance\n                return handler(request.override(tool=my_dynamic_tool))\n            return handler(request)\n'.strip()
```

错误消息会列出未知工具（`{unknown_tool_names}`）和已注册工具（`{available_tool_names}`）。如果中间件在 `wrap_model_call` 中修改了 `request.tools`，但新工具未注册，智能体就可能报告此错误。

## 修复方式 {#resolution}

1. **在创建智能体时注册工具。** 将工具传入 `create_agent(tools=[...])`，或在中间件的 `tools` 上声明。这样每次调用智能体都能使用这些工具，适用于大多数情况。
2. **让中间件处理运行时添加的工具。** 实现 `wrap_tool_call`，直接执行动态工具，或使用 `request.override(tool=...)` 指定要执行的工具实例。
