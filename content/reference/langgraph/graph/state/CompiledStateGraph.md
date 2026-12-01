---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph
title: CompiledStateGraph
kind: class
descriptionZh: 由 StateGraph.compile() 创建、可直接执行的图。
qualifiedName: langgraph.graph.state.CompiledStateGraph
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1404
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

编译后的图，由 [`StateGraph.compile()`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/compile) 创建。它继承 `Pregel` 的执行能力；同步或异步调用可参阅 [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel)。


## 签名 {#signature}

```python
CompiledStateGraph(
    self,
    *,
    builder: StateGraph[StateT, ContextT, InputT, OutputT],
    schema_to_mapper: dict[type[Any], Callable[[Any], Any] | None],
    kwargs: Any = {},
)
```

## 继承 {#extends}

- `Pregel[StateT, ContextT, InputT, OutputT]`
- `Generic[StateT, ContextT, InputT, OutputT]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    *,
    builder: StateGraph[StateT, ContextT, InputT, OutputT],
    schema_to_mapper: dict[type[Any], Callable[[Any], Any] | None],
    kwargs: Any = {},
) -> None
```

| 名称 | 类型 |
|------|------|
| `builder` | `StateGraph[StateT, ContextT, InputT, OutputT]` |
| `schema_to_mapper` | `dict[type[Any], Callable[[Any], Any] \| None]` |
| `kwargs` | `Any` |


## 属性 {#properties}

- `builder`
- `schema_to_mapper`

## 方法 {#methods}

- [`get_input_jsonschema()`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/get_input_jsonschema)
- [`get_output_jsonschema()`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/get_output_jsonschema)
- [`attach_node()`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/attach_node)
- [`attach_edge()`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/attach_edge)
- [`attach_branch()`](https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/attach_branch)
