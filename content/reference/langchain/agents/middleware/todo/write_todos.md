---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/write_todos"
title: "write_todos"
qualifiedName: "langchain.agents.middleware.todo.write_todos"
descriptionZh: "为当前工作会话创建并管理结构化任务清单。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L139"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为当前工作会话创建并管理结构化任务清单。

## 签名 {#signature}

```python
def write_todos(
    todos: list[Todo],
    tool_call_id: Annotated[str, InjectedToolCallId],
) -> Command[Any]:
    ...
```

**说明：** 该工具用输入清单替换原清单。中间件注册的工具还会生成带有原工具调用 ID 的 `ToolMessage`；这里展示的是被 `@tool` 包装前的 Python 函数签名；`tool_call_id` 由工具运行时注入。
