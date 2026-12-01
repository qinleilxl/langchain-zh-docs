---
source: https://reference.langchain.com/python/langchain-core/tools/structured
title: structured
kind: module
descriptionZh: 提供支持多个输入参数的结构化工具。
qualifiedName: langchain_core.tools.structured
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

结构化工具。

## 字段 {#attributes}

- <span id="member-FILTERED_ARGS-0"></span>[`FILTERED_ARGS`](https://reference.langchain.com/python/langchain-core/tools/base/FILTERED_ARGS)：从函数签名推断工具模式时默认排除的参数名称。

## 函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)
- <span id="member-create_schema_from_function-1"></span>[`create_schema_from_function()`](https://reference.langchain.com/python/langchain-core/tools/base/create_schema_from_function)：从函数签名生成 Pydantic 参数模式。
- <span id="member-is_basemodel_subclass-2"></span>[`is_basemodel_subclass()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_subclass)
- <span id="member-model_json_schema-3"></span>[`model_json_schema()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/model_json_schema)

## 类 {#classes}

- <span id="member-AsyncCallbackManagerForToolRun-0"></span>[`AsyncCallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForToolRun)
- <span id="member-CallbackManagerForToolRun-1"></span>[`CallbackManagerForToolRun`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManagerForToolRun)
- <span id="member-RunnableConfig-2"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)
- <span id="member-BaseTool-3"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)
- <span id="member-ToolCall-4"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-StructuredTool-5"></span>[`StructuredTool`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool)

## 类型别名 {#type-aliases}

- <span id="member-ArgsSchema-0"></span>[`ArgsSchema`](https://reference.langchain.com/python/langchain-core/tools/base/ArgsSchema)：工具参数模式的类型别名，可以是 Pydantic 模型类或 JSON Schema 字典。
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel: type[BaseModel] | type[BaseModelV1]`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
