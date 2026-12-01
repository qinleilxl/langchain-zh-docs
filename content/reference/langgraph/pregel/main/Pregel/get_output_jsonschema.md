---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_output_jsonschema
title: get_output_jsonschema
kind: method
descriptionZh: 把图的输出模式导出为 JSON Schema。
qualifiedName: langgraph.pregel.main.Pregel.get_output_jsonschema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1135
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把图的输出模式导出为 JSON Schema。

## 签名 {#signature}

```python
def get_output_jsonschema(
    self, config: RunnableConfig | None = None
) -> dict[str, Any]: ...
```

## 参数 {#parameters}

- <span id="config"></span>`config`：与当前图默认配置合并的可选运行配置。

## 返回值 {#returns}

[`get_output_schema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_output_schema) 所返回模型对应的 JSON Schema 字典。
