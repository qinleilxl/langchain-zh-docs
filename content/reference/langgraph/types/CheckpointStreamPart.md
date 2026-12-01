---
source: https://reference.langchain.com/python/langgraph/types/CheckpointStreamPart
title: CheckpointStreamPart
kind: class
descriptionZh: 检查点流模式所输出的数据项。
qualifiedName: langgraph.types.CheckpointStreamPart
version: 1.2.21
codeSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/langgraph/types.py#L322
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/LICENSE
---

在 `stream_mode="checkpoints"` 模式下发出的流式数据项。

## 签名 {#signature}

```python
CheckpointStreamPart()
```

## 继承 {#extends}

- `TypedDict`
- `Generic[StateT]`

## 构造函数 {#constructors}

```python
__init__(
    type: Literal['checkpoints'],
    ns: tuple[str, ...],
    data: CheckpointPayload[StateT],
)
```

| 名称 | 类型 |
|------|------|
| `type` | `Literal['checkpoints']` |
| `ns` | `tuple[str, ...]` |
| `data` | `CheckpointPayload[StateT]` |


## 属性 {#properties}

- `type`
- `ns`
- `data`
