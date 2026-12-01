---
source: https://reference.langchain.com/python/langgraph/types/CustomStreamPart
title: CustomStreamPart
kind: class
descriptionZh: 由节点中的 StreamWriter 产生的自定义流式数据项。
qualifiedName: langgraph.types.CustomStreamPart
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L311
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

在 `stream_mode="custom"` 模式下发出的流式数据项。

`data` 是在节点内部传给 `StreamWriter` 的原始值。

## 签名 {#signature}

```python
CustomStreamPart()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['custom'],
    ns: tuple[str, ...],
    data: Any,
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['custom']` |
| `ns` | `tuple[str, ...]` |
| `data` | `Any` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
