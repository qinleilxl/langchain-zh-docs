---
source: https://reference.langchain.com/python/langgraph/types/DebugStreamPart
title: DebugStreamPart
kind: class
descriptionZh: 调试流模式所输出的数据项。
qualifiedName: langgraph.types.DebugStreamPart
version: 1.2.21
codeSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/langgraph/types.py#L345
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/LICENSE
---

在 `stream_mode="debug"` 模式下发出的流式数据项。

## 签名 {#signature}

```python
DebugStreamPart()
```

## 继承 {#extends}

- `TypedDict`
- `Generic[StateT]`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['debug'],
    ns: tuple[str, ...],
    data: DebugPayload[StateT],
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['debug']` |
| `ns` | `tuple[str, ...]` |
| `data` | `DebugPayload[StateT]` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
