---
source: https://reference.langchain.com/python/langgraph/types/ValuesStreamPart
title: ValuesStreamPart
kind: class
descriptionZh: 包含每步结束时完整状态的流式数据项。
qualifiedName: langgraph.types.ValuesStreamPart
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L274
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

在 `stream_mode="values"` 模式下发出的流式数据项。

`data` 包含每一步后的完整状态，也就是 `read_channels()` 的返回值。

## 签名 {#signature}

```python
ValuesStreamPart()
```

## 继承 {#extends}

- `TypedDict`
- `Generic[OutputT]`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['values'],
    ns: tuple[str, ...],
    data: OutputT,
    interrupts: tuple[Interrupt, ...],
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['values']` |
| `ns` | `tuple[str, ...]` |
| `data` | `OutputT` |
| `interrupts` | `tuple[Interrupt, ...]` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
- `interrupts`
