---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/todo/Todo"
title: "Todo"
qualifiedName: "langchain.agents.middleware.todo.Todo"
descriptionZh: "单条待办事项，包含内容和状态。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/todo.py#L25"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

单条待办事项，包含内容和状态。

## 签名 {#signature}

```python
class Todo(TypedDict):
    content: str
    status: Literal['pending', 'in_progress', 'completed']
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `content` | `str` |
| `status` | `Literal['pending', 'in_progress', 'completed']` |

## 属性 {#properties}

- <span id="member-content-0"></span>[`content`](https://reference.langchain.com/python/langchain/agents/middleware/todo/Todo/content)：待办事项的内容或说明。
- <span id="member-status-1"></span>[`status`](https://reference.langchain.com/python/langchain/agents/middleware/todo/Todo/status)：待办事项的当前状态。
