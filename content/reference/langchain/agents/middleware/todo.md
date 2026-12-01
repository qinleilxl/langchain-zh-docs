---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo"
title: "todo"
qualifiedName: "langchain.agents.middleware.todo"
descriptionZh: "用于智能体规划和任务管理的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于智能体规划和任务管理的中间件。

## 属性 {#properties}

- <span id="member-OmitFromInput-0"></span>[`OmitFromInput`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromInput)：标记状态字段应从输入模式中排除的注解。
- <span id="member-ResponseT-1"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-WRITE_TODOS_TOOL_DESCRIPTION-2"></span>[`WRITE_TODOS_TOOL_DESCRIPTION`](https://reference.langchain.com/python/langchain/agents/middleware/todo/WRITE_TODOS_TOOL_DESCRIPTION)：`write_todos` 工具的默认说明，描述使用场合、任务状态和更新方式。
- <span id="member-WRITE_TODOS_SYSTEM_PROMPT-3"></span>[`WRITE_TODOS_SYSTEM_PROMPT`](https://reference.langchain.com/python/langchain/agents/middleware/todo/WRITE_TODOS_SYSTEM_PROMPT)：待办清单中间件加入系统消息的默认提示词。

## 函数 {#functions}

- <span id="member-write_todos-0"></span>[`write_todos()`](https://reference.langchain.com/python/langchain/agents/middleware/todo/write_todos)：为当前工作会话创建并管理结构化任务清单。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ModelRequest-2"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-3"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-Todo-4"></span>[`Todo`](https://reference.langchain.com/python/langchain/agents/middleware/todo/Todo)：单条待办事项，包含内容和状态。
- <span id="member-PlanningState-5"></span>[`PlanningState`](https://reference.langchain.com/python/langchain/agents/middleware/todo/PlanningState)：待办清单中间件使用的状态架构。
- <span id="member-WriteTodosInput-6"></span>[`WriteTodosInput`](https://reference.langchain.com/python/langchain/agents/middleware/todo/WriteTodosInput)：`write_todos` 工具的输入架构。
- <span id="member-TodoListMiddleware-7"></span>[`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)：为智能体添加 write_todos 工具，用于记录多步任务的计划和进度。
