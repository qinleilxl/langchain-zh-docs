---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/_IgnoreUnserializable/handle_invalid_for_json_schema"
title: "handle_invalid_for_json_schema"
qualifiedName: "langchain_core.utils.pydantic._IgnoreUnserializable.handle_invalid_for_json_schema"
descriptionZh: "当 Pydantic 无法将某个核心模式转换为 JSON Schema 时，返回空模式。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L198"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

当 Pydantic 无法将某个核心模式转换为 JSON Schema 时，返回空模式。

这是内部 JSON Schema 生成器的覆盖方法。遇到无法为之生成 JSON Schema 的核心类型时，它忽略该类型，而不是沿用 Pydantic 默认抛出错误的行为。参见 [Pydantic 的 JSON Schema 自定义文档](https://docs.pydantic.dev/latest/concepts/json_schema/#customizing-the-json-schema-generation-process)。

## 签名 {#signature}

~~~python
handle_invalid_for_json_schema(
    self, schema: core_schema.CoreSchema, error_info: str
) -> JsonSchemaValue
~~~

## 参数 {#parameters}

- `schema`：无法转换的 Pydantic 核心模式。
- `error_info`：错误背景信息；当前实现不读取此参数。

## 返回值 {#returns}

`JsonSchemaValue`：始终返回空字典 `{}`。
