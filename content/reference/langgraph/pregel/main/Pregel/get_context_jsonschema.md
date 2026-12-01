---
source: https://reference.langchain.com/python/langgraph/pregel/main/Pregel/get_context_jsonschema
title: get_context_jsonschema
kind: method
descriptionZh: 返回图运行时上下文的 JSON Schema。
qualifiedName: langgraph.pregel.main.Pregel.get_context_jsonschema
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/main.py#L1072
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

返回图运行时上下文的 JSON Schema。

## 签名 {#signature}

```python
def get_context_jsonschema(self) -> dict[str, Any] | None: ...
```

## 返回值 {#returns}

模式字典。若没有配置 `context_schema`，返回 `None`。

## 异常 {#raises}

`ValueError`：已设置的上下文类型既不是 Pydantic `BaseModel` 子类，也不是 `TypedDict` 或数据类。
