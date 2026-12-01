---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware/after_model"
title: "after_model"
qualifiedName: "langchain.agents.middleware.todo.TodoListMiddleware.after_model"
descriptionZh: "检查是否并行调用了 `write_todos` 工具，如有则返回错误。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L285"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

检查是否并行调用了 `write_todos` 工具，如有则返回错误。

每轮模型调用最多更新一次待办清单。`write_todos` 每次都会替换整个清单，并行调用多次会让更新顺序不明确。这个方法会拒绝包含多个 `write_todos` 调用的模型响应，避免冲突。

## 签名 {#signature}

```python
def after_model(
    self,
    state: PlanningState[ResponseT],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `PlanningState[ResponseT]` | 是 | 包含消息的当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | LangGraph 运行时实例。 |

## 返回值 {#returns}

`dict[str, Any] | None`

如果检测到多个 `write_todos` 调用，返回一个字典，其中每个调用都对应一条错误 `ToolMessage`；否则返回 `None`。

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
