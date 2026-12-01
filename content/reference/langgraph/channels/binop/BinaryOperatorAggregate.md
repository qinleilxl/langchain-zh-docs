---
source: https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate
title: BinaryOperatorAggregate
kind: class
descriptionZh: 通过二元运算符把新值并入当前聚合值。
qualifiedName: langgraph.channels.binop.BinaryOperatorAggregate
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/channels/binop.py#L66
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

保存把二元运算符依次应用于当前值与每个新值后的结果。

```python
import operator

total = Channels.BinaryOperatorAggregate(int, operator.add)
```

## 签名 {#signature}

```python
BinaryOperatorAggregate(
    self,
    typ: type[Value],
    operator: Callable[[Value, Value], Value],
)
```

## 继承 {#extends}

- `Generic[Value]`
- `BaseChannel[Value, Value, Value]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    typ: type[Value],
    operator: Callable[[Value, Value], Value],
)
```

| 名称 | 类型 |
|------|------|
| `typ` | `type[Value]` |
| `operator` | `Callable[[Value, Value], Value]` |


## 属性 {#properties}

- `operator`
- `value`
- `ValueType`
- `UpdateType`

## 方法 {#methods}

- [`copy()`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate/copy)
- [`from_checkpoint()`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate/from_checkpoint)
- [`update()`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate/update)
- [`get()`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate/get)
- [`is_available()`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate/is_available)
- [`checkpoint()`](https://reference.langchain.com/python/langgraph/channels/binop/BinaryOperatorAggregate/checkpoint)
