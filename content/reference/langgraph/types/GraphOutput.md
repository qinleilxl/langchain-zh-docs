---
source: https://reference.langchain.com/python/langgraph/types/GraphOutput
title: GraphOutput
kind: class
descriptionZh: 使用 v2 版本执行图时返回的带类型容器。
qualifiedName: langgraph.types.GraphOutput
version: 1.2.21
codeSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/langgraph/types.py#L380
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/a054ed08dcee7ecc4105706d38c0b4aa0b3c3c32/libs/langgraph/LICENSE
---

当 `invoke()` 或 `ainvoke()` 使用 `version="v2"` 时，返回此带类型的容器。

## 签名 {#signature}

```python
GraphOutput(
    self,
    value: OutputT,
    interrupts: tuple[Interrupt, ...] = (),
)
```

## 继承 {#extends}

- `Generic[OutputT]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    value: OutputT,
    interrupts: tuple[Interrupt, ...] = (),
) -> None
```

| 名称 | 类型 |
|------|------|
| `value` | `OutputT` |
| `interrupts` | `tuple[Interrupt, ...]` |


## 属性 {#properties}

- `value`
- `interrupts`
