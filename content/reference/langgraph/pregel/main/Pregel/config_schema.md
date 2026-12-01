---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/config_schema
title: config_schema
kind: method
descriptionZh: 返回旧版运行配置的 Pydantic 模型。
qualifiedName: langgraph.pregel.main.Pregel.config_schema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1028
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

返回旧版运行配置的 Pydantic 模型。

## 签名 {#signature}

```python
def config_schema(self, *, include: Sequence[str] | None = None) -> type[BaseModel]: ...
```

## 弃用说明 {#deprecated}

此方法已弃用。需要上下文模式时，请使用 [`get_context_jsonschema()`](https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_context_jsonschema)。

## 参数 {#parameters}

- <span id="include"></span>`include`：除 `configurable` 外要纳入的 `RunnableConfig` 字段名。未指定时不额外纳入字段。

## 返回值 {#returns}

Pydantic 模型类；设置了上下文模式时，模型包含 `configurable` 字段。
