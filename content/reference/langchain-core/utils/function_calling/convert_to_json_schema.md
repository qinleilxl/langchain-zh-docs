---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_json_schema"
title: "convert_to_json_schema"
qualifiedName: "langchain_core.utils.function_calling.convert_to_json_schema"
descriptionZh: "把函数、工具或模型等模式表示转换为 JSON Schema。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L577"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

把函数、工具或模型等模式表示转换为 JSON Schema。

内部先调用 [`convert_to_openai_tool`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool)。函数名成为模式的 `title`；如果函数定义包含 `description` 或 `parameters`，则把说明和参数模式加入结果。转换设置会影响底层工具定义，但返回的不是带 `strict` 字段的工具定义。

## 签名 {#signature}

~~~python
convert_to_json_schema(
    schema: dict[str, Any] | type[BaseModel] | Callable[..., Any] | BaseTool,
    *,
    strict: bool | None = None,
) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="schema"></span>`schema`（`dict[str, Any] | type[BaseModel] | Callable[..., Any] | BaseTool`）：待转换的字典、Pydantic 模型类、Python 可调用对象或 LangChain 工具。
- <span id="strict"></span>`strict`（`bool | None`）：指定是否要求模型输出完全符合函数定义里的 JSON Schema。默认值 `None` 表示转换时不新增 `strict` 字段；输入中已有的设置可能保留。

## 返回值 {#returns}

`dict[str, Any]`：输入所对应的 JSON Schema。

## 异常 {#raises}

如果无法生成包含函数名的有效 OpenAI 函数工具定义，则抛出 `ValueError`。
