---
source: https://reference.langchain.com/python/langgraph/types/UpdatesStreamPart
title: UpdatesStreamPart
kind: class
descriptionZh: 包含节点输出和可选中断信息的更新流数据项。
qualifiedName: langgraph.types.UpdatesStreamPart
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L286
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

在 `stream_mode="updates"` 模式下发出的流式数据项。

`data` 将节点名称映射到对应的输出。它也可以含有 `__interrupt__`（由 `Interrupt` 字典组成的元组）和 `__metadata__` 键。

## 签名 {#signature}

```python
UpdatesStreamPart()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['updates'],
    ns: tuple[str, ...],
    data: dict[str, Any],
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['updates']` |
| `ns` | `tuple[str, ...]` |
| `data` | `dict[str, Any]` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
