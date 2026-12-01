---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_function"
title: "convert_to_openai_function"
qualifiedName: "langchain_core.utils.function_calling.convert_to_openai_function"
descriptionZh: "将字典、类、函数或 LangChain 工具转换为 OpenAI 函数定义。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L377"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将字典、类、函数或 LangChain 工具转换为 OpenAI 函数定义。

**自 `langchain-core` 0.3.16 起：** `description` 和 `parameters` 为可选字段。在函数定义中，只有 `name` 是必需字段。

## 签名 {#signature}

~~~python
convert_to_openai_function(
    function: Mapping[str, Any] | type | Callable[..., Any] | BaseTool,
    *,
    strict: bool | None = None,
) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="function"></span>`function`（`Mapping[str, Any] | type | Callable[..., Any] | BaseTool`）：要转换的字典、Pydantic `BaseModel` 模型类、`TypedDict` 类、LangChain 工具对象或 Python 函数。传入字典时，字典应当是有效的 OpenAI 函数定义、带顶层 `title` 的 JSON Schema、Anthropic 格式的工具定义，或 Amazon Bedrock Converse 格式的工具定义。
- <span id="strict"></span>`strict`（`bool | None`）：指定是否要求模型输出完全符合函数定义里的 JSON Schema。默认值 `None` 表示转换时不新增 `strict` 字段；输入中已有的设置可能保留。 设为 `True` 时，还会在参数模式中递归处理 `additionalProperties`。

## 返回值 {#returns}

`dict[str, Any]`：与 OpenAI 函数调用 API 兼容的函数定义字典。

## 异常 {#raises}

输入格式不受支持，或输入中已有的 `strict` 值与显式传入的值冲突时，会抛出 `ValueError`。若只给出名称却设定 `strict=True`，还需提供参数模式，否则会抛出 `KeyError`。
