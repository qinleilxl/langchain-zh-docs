---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/PlanningState"
title: "PlanningState"
qualifiedName: "langchain.agents.middleware.todo.PlanningState"
descriptionZh: "待办清单中间件使用的状态架构。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L35"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

待办清单中间件使用的状态架构。

## 签名 {#signature}

```python
class PlanningState(AgentState[ResponseT]):
    ...
```

## 继承关系 {#extends}

- `AgentState[ResponseT]`

## 类型参数 {#type-parameters}

- `ResponseT`：结构化响应的类型，默认为 `Any`。

## 属性 {#properties}

- <span id="member-todos-0"></span>[`todos`](https://reference.langchain.com/python/langchain/agents/middleware/todo/PlanningState/todos)：用于跟踪任务进度的待办事项列表。

## 继承的成员 {#inherited-members}

### `AgentState`

- <span id="inherited-AgentState-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/messages)
- <span id="inherited-AgentState-jump_to-1"></span>[`jump_to`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/jump_to)
- <span id="inherited-AgentState-structured_response-2"></span>[`structured_response`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/structured_response)
