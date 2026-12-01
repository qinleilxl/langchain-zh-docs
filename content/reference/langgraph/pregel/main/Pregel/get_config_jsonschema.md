---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_config_jsonschema
title: get_config_jsonschema
kind: method
descriptionZh: 把旧版运行配置模式转换为 JSON Schema。
qualifiedName: langgraph.pregel.main.Pregel.get_config_jsonschema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1054
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把旧版运行配置模式转换为 JSON Schema。

## 签名 {#signature}

```python
def get_config_jsonschema(
    self, *, include: Sequence[str] | None = None
) -> dict[str, Any]: ...
```

## 弃用说明 {#deprecated}

此方法已弃用，请改用 [`get_context_jsonschema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_context_jsonschema)。

## 参数 {#parameters}

- <span id="include"></span>`include`：除 `configurable` 外要纳入的 `RunnableConfig` 字段名。未指定时不额外纳入字段。

## 返回值 {#returns}

表示运行配置模式的字典。
