---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/WriteTodosInput"
title: "WriteTodosInput"
qualifiedName: "langchain.agents.middleware.todo.WriteTodosInput"
descriptionZh: "`write_todos` 工具的输入架构。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L46"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

`write_todos` 工具的输入架构。

## 签名 {#signature}

```python
class WriteTodosInput(BaseModel):
    ...
```

## 继承关系 {#extends}

- [`BaseModel`](https://reference.langchain.com/python/langsmith/_models/BaseModel)

## 属性 {#properties}

- <span id="member-todos-0"></span>[`todos`](https://reference.langchain.com/python/langchain/agents/middleware/todo/WriteTodosInput/todos)：本次要写入的完整待办事项列表；工具用这个列表替换原有清单。
