---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling"
title: "function_calling"
qualifiedName: "langchain_core.utils.function_calling"
descriptionZh: "生成 OpenAI 函数调用格式所需的函数定义和工具定义。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成 OpenAI 函数调用格式所需的函数定义和工具定义。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/utils/function_calling/logger)：用于本模块的 Python 日志记录器，以模块名为名称。
- <span id="member-PYTHON_TO_JSON_TYPES-1"></span>[`PYTHON_TO_JSON_TYPES`](https://reference.langchain.com/python/langchain-core/utils/function_calling/PYTHON_TO_JSON_TYPES)：将基本 Python 类型的名称映射为 JSON Schema 类型名称。

## 函数 {#functions}

- <span id="member-beta-0"></span>[`beta`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：标记处于 Beta 阶段的 API。
- <span id="member-dereference_refs-1"></span>[`dereference_refs`](https://reference.langchain.com/python/langchain-core/utils/json_schema/dereference_refs)：解析 JSON Schema 中的 `$ref`，并用引用指向的定义替换引用。
- <span id="member-is_basemodel_subclass-2"></span>[`is_basemodel_subclass`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_subclass)：判断指定的类是否继承自 Pydantic v2 或 v1 兼容层的 `BaseModel`。
- <span id="member-convert_to_openai_function-3"></span>[`convert_to_openai_function`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_function)：将字典、类、函数或 LangChain 工具转换为 OpenAI 函数定义。
- <span id="member-convert_to_openai_tool-4"></span>[`convert_to_openai_tool`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool)：把工具或能描述工具的对象转换为 OpenAI 工具定义。
- <span id="member-convert_to_json_schema-5"></span>[`convert_to_json_schema`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_json_schema)：把函数、工具或模型等模式表示转换为 JSON Schema。
- <span id="member-tool_example_to_messages-6"></span>[`tool_example_to_messages`](https://reference.langchain.com/python/langchain-core/utils/function_calling/tool_example_to_messages)：将结构化提取示例转换为可传给聊天模型的消息列表。

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：表示模型生成的消息。
- <span id="member-BaseMessage-1"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：表示聊天消息的基类。
- <span id="member-HumanMessage-2"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：表示用户发送的消息。
- <span id="member-ToolMessage-3"></span>[`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)：表示某次工具调用的结果。
- <span id="member-BaseTool-4"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)：定义 LangChain 工具的基类。
- <span id="member-FunctionDescription-5"></span>[`FunctionDescription`](https://reference.langchain.com/python/langchain-core/utils/function_calling/FunctionDescription)：描述可发送给大语言模型（LLM）的可调用函数。
- <span id="member-ToolDescription-6"></span>[`ToolDescription`](https://reference.langchain.com/python/langchain-core/utils/function_calling/ToolDescription)：描述可发送给 OpenAI API 的函数工具。
