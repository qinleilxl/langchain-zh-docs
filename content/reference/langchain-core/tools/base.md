---
source: https://reference.langchain.com/python/langchain-core/tools/base
title: base
kind: module
descriptionZh: LangChain 工具的基类与实用函数。
qualifiedName: langchain_core.tools.base
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

LangChain 工具的基类与实用函数。

## 字段 {#attributes}

- <span id="member-FILTERED_ARGS-0"></span>[`FILTERED_ARGS`](https://reference.langchain.com/python/langchain-core/tools/base/FILTERED_ARGS)：从函数签名推断工具模式时默认排除的参数名称。
- <span id="member-TOOL_MESSAGE_BLOCK_TYPES-1"></span>[`TOOL_MESSAGE_BLOCK_TYPES`](https://reference.langchain.com/python/langchain-core/tools/base/TOOL_MESSAGE_BLOCK_TYPES)：运行时认可的工具消息结构化内容块类型。

## 函数 {#functions}

- <span id="member-ensure_config-0"></span>[`ensure_config()`](https://reference.langchain.com/python/langchain-core/runnables/config/ensure_config)
- <span id="member-patch_config-1"></span>[`patch_config()`](https://reference.langchain.com/python/langchain-core/runnables/config/patch_config)
- <span id="member-run_in_executor-2"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)
- <span id="member-set_config_context-3"></span>[`set_config_context()`](https://reference.langchain.com/python/langchain-core/runnables/config/set_config_context)
- <span id="member-coro_with_context-4"></span>[`coro_with_context()`](https://reference.langchain.com/python/langchain-core/runnables/utils/coro_with_context)
- <span id="member-get_fields-5"></span>[`get_fields()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/get_fields)
- <span id="member-is_basemodel_subclass-6"></span>[`is_basemodel_subclass()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_subclass)
- <span id="member-is_pydantic_v1_subclass-7"></span>[`is_pydantic_v1_subclass()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v1_subclass)
- <span id="member-is_pydantic_v2_subclass-8"></span>[`is_pydantic_v2_subclass()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v2_subclass)
- <span id="member-model_json_schema-9"></span>[`model_json_schema()`](https://reference.langchain.com/python/langchain-core/utils/pydantic/model_json_schema)
- <span id="member-create_schema_from_function-10"></span>[`create_schema_from_function()`](https://reference.langchain.com/python/langchain-core/tools/base/create_schema_from_function)：从函数签名生成 Pydantic 参数模式。
- <span id="member-get_all_basemodel_annotations-11"></span>[`get_all_basemodel_annotations()`](https://reference.langchain.com/python/langchain-core/tools/base/get_all_basemodel_annotations)：获取 Pydantic 模型及其父类的类型注解。

## 类 {#classes}

- <span id="member-AsyncCallbackManager-0"></span>[`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)
- <span id="member-CallbackManager-1"></span>[`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)
- <span id="member-ToolCall-2"></span>[`ToolCall`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall)
- <span id="member-ToolMessage-3"></span>[`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)
- <span id="member-ToolOutputMixin-4"></span>[`ToolOutputMixin`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolOutputMixin)
- <span id="member-RunnableConfig-5"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)
- <span id="member-RunnableSerializable-6"></span>[`RunnableSerializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)
- <span id="member-SchemaAnnotationError-7"></span>[`SchemaAnnotationError`](https://reference.langchain.com/python/langchain-core/tools/base/SchemaAnnotationError)：工具参数模式的类型注解缺失或写法不正确时抛出的异常。
- <span id="member-ToolException-8"></span>[`ToolException`](https://reference.langchain.com/python/langchain-core/tools/base/ToolException)：可通过工具的错误处理配置返回给智能体的工具执行异常。
- <span id="member-BaseTool-9"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)
- <span id="member-InjectedToolArg-10"></span>[`InjectedToolArg`](https://reference.langchain.com/python/langchain-core/tools/base/InjectedToolArg)：标记由运行时注入、无需语言模型提供的工具参数。
- <span id="member-InjectedToolCallId-11"></span>[`InjectedToolCallId`](https://reference.langchain.com/python/langchain-core/tools/base/InjectedToolCallId)：标记由运行时注入工具调用 ID 的参数。
- <span id="member-BaseToolkit-12"></span>[`BaseToolkit`](https://reference.langchain.com/python/langchain-core/tools/base/BaseToolkit)：相关工具集合的抽象基类。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks: list[BaseCallbackHandler] | BaseCallbackManager | None`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)
- <span id="member-TypeBaseModel-1"></span>[`TypeBaseModel: type[BaseModel] | type[BaseModelV1]`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
- <span id="member-ArgsSchema-2"></span>[`ArgsSchema`](https://reference.langchain.com/python/langchain-core/tools/base/ArgsSchema)：工具参数模式的类型别名，可以是 Pydantic 模型类或 JSON Schema 字典。
- <span id="member-MessageContentBlock-3"></span>[`MessageContentBlock`](https://reference.langchain.com/python/langchain-core/tools/base/MessageContentBlock)：可用纯文本或字典表示的单个消息内容块。
- <span id="member-ToolExceptionHandlerOutput-4"></span>[`ToolExceptionHandlerOutput`](https://reference.langchain.com/python/langchain-core/tools/base/ToolExceptionHandlerOutput)：工具错误处理器返回的字符串或消息内容块序列。
