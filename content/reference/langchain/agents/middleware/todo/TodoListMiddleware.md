---
source: https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware
title: TodoListMiddleware
kind: class
descriptionZh: 为智能体添加 write_todos 工具，用于记录多步任务的计划和进度。
qualifiedName: langchain.agents.middleware.todo.TodoListMiddleware
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L174
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
TodoListMiddleware(
    *,
    system_prompt: str = WRITE_TODOS_SYSTEM_PROMPT,
    tool_description: str = WRITE_TODOS_TOOL_DESCRIPTION,
)
```

## 工作方式 {#description}

中间件添加 `write_todos`，智能体可用它创建和维护结构化待办列表。它也会在系统提示词中加入工具使用指引。该工具每次更新会替换整个列表，因此同一次模型调用最多允许一次 `write_todos` 调用，避免并行调用互相覆盖。

## 参数 {#parameters}

### `system_prompt` {#system_prompt}

默认 `WRITE_TODOS_SYSTEM_PROMPT`。自定义提示词，指导智能体何时以及如何使用待办工具。

### `tool_description` {#tool_description}

默认 `WRITE_TODOS_TOOL_DESCRIPTION`。自定义 `write_todos` 的工具描述。

## 示例 {#examples}

```python
from langchain.agents import create_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_agent(
    "openai:gpt-5.5",
    middleware=[TodoListMiddleware()],
)
result = agent.invoke({
    "messages": [{"role": "user", "content": "为文档改版拟定三步计划，并维护待办列表。"}],
})
print(result.get("todos", []))
```

智能体调用工具创建列表后，`todos` 字段可用来显示各事项的状态。

## 基类 {#bases}

继承 `AgentMiddleware[PlanningState[ResponseT], ContextT, ResponseT]`。

## 主要成员 {#attributes}

`state_schema`、`system_prompt`、`tool_description`、`tools`。主要钩子包括 [`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware/wrap_model_call)、[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware/awrap_model_call)、[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware/after_model) 和 [`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware/aafter_model)。

本页覆盖公开构造参数及基本用法。钩子签名和继承成员以英文 API 参考为准。
