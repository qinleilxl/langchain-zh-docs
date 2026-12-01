---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool"
title: "convert_to_openai_tool"
qualifiedName: "langchain_core.utils.function_calling.convert_to_openai_tool"
descriptionZh: "把工具或能描述工具的对象转换为 OpenAI 工具定义。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L515"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

把工具或能描述工具的对象转换为 OpenAI 工具定义。

[OpenAI 工具定义参考](https://platform.openai.com/docs/api-reference/chat/create#chat-create-tools)

**自 `langchain-core` 0.3.16 起：** `description` 和 `parameters` 为可选字段。在函数定义中，只有 `name` 是必需字段。

**自 `langchain-core` 0.3.44 起：** 已符合 OpenAI Responses API 格式的工具字典可原样返回，例如 `type` 为 `"file_search"`、`"function"`、`"computer_use_preview"`、`"web_search_preview"` 或 `"apply_patch"` 的字典。

**自 `langchain-core` 0.3.63 起：** 支持 OpenAI 的内置图像生成工具。

## 签名 {#signature}

~~~python
convert_to_openai_tool(
    tool: Mapping[str, Any] | type[BaseModel] | Callable[..., Any] | BaseTool,
    *,
    strict: bool | None = None,
) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="tool"></span>`tool`（`Mapping[str, Any] | type[BaseModel] | Callable[..., Any] | BaseTool`）：要转换的字典、Pydantic `BaseModel` 模型类、Python 函数或 LangChain `BaseTool`。传入字典时，字典应当是有效的 OpenAI 函数定义、带顶层 `title` 的 JSON Schema、Anthropic 格式的工具定义，或 Amazon Bedrock Converse 格式的工具定义。 已符合 OpenAI 工具格式的字典也可直接传入。
- <span id="strict"></span>`strict`（`bool | None`）：指定是否要求模型输出完全符合函数定义里的 JSON Schema。默认值 `None` 表示转换时不新增 `strict` 字段；输入中已有的设置可能保留。 对于原样返回的工具字典，此参数不会改写字典。

## 返回值 {#returns}

`dict[str, Any]`：与 OpenAI 工具调用 API 兼容的工具定义字典。通常会把函数定义放入 `{"type": "function", "function": ...}`，但已有 OpenAI 工具字典等情况除外。
