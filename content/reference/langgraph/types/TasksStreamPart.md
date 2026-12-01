---
source: https://reference.langchain.com/python/langgraph/types/TasksStreamPart
title: TasksStreamPart
kind: class
descriptionZh: 任务模式所输出的开始或结果事件。
qualifiedName: langgraph.types.TasksStreamPart
version: 1.2.21
codeSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/langgraph/types.py#L330
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/LICENSE
---

在 `stream_mode="tasks"` 模式下发出的流式数据项。

对于任务开始事件，`data` 是含有 `id`、`name`、`input` 和 `triggers` 键的 `TaskPayload`。

对于任务结果事件，`data` 是含有 `id`、`name`、`error`、`interrupts` 和 `result` 键的 `TaskResultPayload`。

## 签名 {#signature}

```python
TasksStreamPart()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['tasks'],
    ns: tuple[str, ...],
    data: TaskPayload | TaskResultPayload,
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['tasks']` |
| `ns` | `tuple[str, ...]` |
| `data` | `TaskPayload \| TaskResultPayload` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
