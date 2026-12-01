---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware/tools"
title: "tools"
qualifiedName: "langchain.agents.middleware.todo.TodoListMiddleware.tools"
descriptionZh: "中间件注册的 `write_todos` 结构化工具，包含同步和异步实现。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L220"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

中间件注册的 `write_todos` 结构化工具，包含同步和异步实现。

## 签名 {#signature}

```python
self.tools = [StructuredTool.from_function(name='write_todos', description=tool_description, func=_write_todos, coroutine=_awrite_todos, args_schema=WriteTodosInput, infer_schema=False)]
```
