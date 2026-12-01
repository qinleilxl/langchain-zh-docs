---
source: https://reference.langchain.com/python/langgraph/graph/state/CompiledStateGraph/get_output_jsonschema
title: get_output_jsonschema
kind: method
descriptionZh: 根据状态图的输出模式生成 JSON Schema。
qualifiedName: langgraph.graph.state.CompiledStateGraph.get_output_jsonschema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/state.py#L1434
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

根据构建器的 `output_schema`、注册的模式以及通道定义，生成图输出的 JSON Schema。

## 签名 {#signature}

```python
get_output_jsonschema(
    self, config: RunnableConfig | None = None
) -> dict[str, Any]
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig | None`）：可选的 `RunnableConfig`。此版本保留了该参数以兼容接口，但不使用它生成模式。 默认值为 `None`。

## 返回值 {#returns}

表示图输出模式的 JSON Schema 字典。
