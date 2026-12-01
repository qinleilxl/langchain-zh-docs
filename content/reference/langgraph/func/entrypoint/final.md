---
source: https://reference.langchain.com/python/langgraph/func/entrypoint/final
title: final
kind: class
descriptionZh: 让入口函数的返回值与写入检查点的值相互独立。
qualifiedName: langgraph.func.entrypoint.final
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/func/__init__.py#L475
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

入口函数可以返回的一个基本类型。

使用它可以向检查点保存器写入一个值，同时让入口函数返回另一个值。

## 签名 {#signature}

```python
final(
    self,
    *,
    value: R,
    save: S,
)
```

## 说明 {#description}

**让返回值与保存值相互独立：**

```python
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.func import entrypoint

@entrypoint(checkpointer=InMemorySaver())
def my_workflow(
    number: int,
    *,
    previous: Any = None,
) -> entrypoint.final[int, int]:
    previous = previous or 0
    # This will return the previous value to the caller, saving
    # 2 * number to the checkpoint, which will be used in the next invocation
    # for the `previous` parameter.
    return entrypoint.final(value=previous, save=2 * number)

config = {"configurable": {"thread_id": "1"}}

my_workflow.invoke(3, config)  # 0 (previous was None)
my_workflow.invoke(1, config)  # 6 (previous was 3 * 2 from the previous invocation)
```

## 继承 {#extends}

- `Generic[R, S]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    value: R,
    save: S,
) -> None
```

| 名称 | 类型 |
|------|------|
| `value` | `R` |
| `save` | `S` |


## 属性 {#properties}

- `value`
- `save`
