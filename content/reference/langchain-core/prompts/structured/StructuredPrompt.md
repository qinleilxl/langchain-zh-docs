---
source: https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt
title: StructuredPrompt
kind: class
descriptionZh: 语言模型的结构化提示模板。
qualifiedName: langchain_core.prompts.structured.StructuredPrompt
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/structured.py#L36
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

语言模型的结构化提示模板。

## 签名 {#signature}

```python
StructuredPrompt(
    messages: Sequence[MessageLikeRepresentation],
    schema_: dict[str, Any] | type[BaseModel] | None=None,
    *,
    structured_output_kwargs: dict[str, Any] | None=None,
    template_format: PromptTemplateFormat='f-string',
    **kwargs: Any,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[MessageLikeRepresentation]` | 是 | 消息序列。 |
| <span id="schema_"></span>`schema_` | `dict[str, Any] \| type[BaseModel] \| None` | 否 | 结构化提示的模式。 默认值：`None`。 |
| <span id="structured_output_kwargs"></span>`structured_output_kwargs` | `dict[str, Any] \| None` | 否 | 结构化输出所用的其他关键字参数。 默认值：`None`。 |
| <span id="template_format"></span>`template_format` | `PromptTemplateFormat` | 否 | 提示所用的模板格式。 默认值：`'f-string'`。 |

## 继承关系 {#extends}

- `ChatPromptTemplate`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    messages: Sequence[MessageLikeRepresentation],
    schema_: dict[str, Any] | type[BaseModel] | None=None,
    *,
    structured_output_kwargs: dict[str, Any] | None=None,
    template_format: PromptTemplateFormat='f-string',
    **kwargs: Any,
) -> None: ...
```

| 名称 | 类型 |
| --- | --- |
| `messages` | `Sequence[MessageLikeRepresentation]` |
| `schema_` | `dict[str, Any] \| type[BaseModel] \| None` |
| `structured_output_kwargs` | `dict[str, Any] \| None` |
| `template_format` | `PromptTemplateFormat` |
| `**kwargs` | `Any` |

## 属性 {#properties}

- <span id="member-schema_-0"></span>[`schema_: dict[str, Any] | type`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/schema_)：结构化提示的模式。
- <span id="member-structured_output_kwargs-1"></span>[`structured_output_kwargs: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/structured_output_kwargs)

## 方法 {#methods}

- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="member-from_messages_and_schema-1"></span>[`from_messages_and_schema()`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/from_messages_and_schema)：用多种格式的消息创建聊天提示模板。
- <span id="member-pipe-2"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt/pipe)：通过管道将结构化提示连接到语言模型。

## 继承自 `ChatPromptTemplate` {#inherited-from-ChatPromptTemplate}

- <span id="inherited-ChatPromptTemplate-messages-0"></span>[`messages: Annotated[list[MessageLike], SkipValidation()]`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/messages)：消息列表，可同时包含消息提示模板和现成的消息。
- <span id="inherited-ChatPromptTemplate-validate_template-1"></span>[`validate_template: bool`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/validate_template)：是否尝试验证模板。
- <span id="inherited-ChatPromptTemplate-validate_input_variables-0"></span>[`validate_input_variables()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/validate_input_variables)：验证输入变量。
- <span id="inherited-ChatPromptTemplate-from_template-1"></span>[`from_template()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/from_template)：从模板字符串创建聊天提示模板。
- <span id="inherited-ChatPromptTemplate-from_messages-2"></span>[`from_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/from_messages)：用多种格式的消息创建聊天提示模板。
- <span id="inherited-ChatPromptTemplate-format_messages-3"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/format_messages)：将聊天模板格式化为最终消息列表。
- <span id="inherited-ChatPromptTemplate-aformat_messages-4"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/aformat_messages)：异步将聊天模板格式化为最终消息列表。
- <span id="inherited-ChatPromptTemplate-partial-5"></span>[`partial()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/partial)：获取已预填部分输入变量的新 `ChatPromptTemplate`。
- <span id="inherited-ChatPromptTemplate-append-6"></span>[`append()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/append)：将一条消息追加到聊天模板末尾。
- <span id="inherited-ChatPromptTemplate-extend-7"></span>[`extend()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/extend)：将一组消息追加到聊天模板。
- <span id="inherited-ChatPromptTemplate-save-8"></span>[`save()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/save)：将提示保存到文件。
- <span id="inherited-ChatPromptTemplate-pretty_repr-9"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/pretty_repr)：便于阅读的表示形式。

## 继承自 `BaseChatPromptTemplate` {#inherited-from-BaseChatPromptTemplate}

- <span id="inherited-BaseChatPromptTemplate-lc_attributes-0"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/lc_attributes)
- <span id="inherited-BaseChatPromptTemplate-format-0"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format)：将聊天模板格式化为字符串。
- <span id="inherited-BaseChatPromptTemplate-aformat-1"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat)：异步将聊天模板格式化为字符串。
- <span id="inherited-BaseChatPromptTemplate-format_prompt-2"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format_prompt)：格式化提示。
- <span id="inherited-BaseChatPromptTemplate-aformat_prompt-3"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat_prompt)：异步格式化提示。
- <span id="inherited-BaseChatPromptTemplate-format_messages-4"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format_messages)：使用关键字参数格式化出一组消息。
- <span id="inherited-BaseChatPromptTemplate-aformat_messages-5"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat_messages)：使用关键字参数异步格式化出一组消息。
- <span id="inherited-BaseChatPromptTemplate-pretty_repr-6"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/pretty_repr)：便于阅读的表示形式。
- <span id="inherited-BaseChatPromptTemplate-pretty_print-7"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/pretty_print)：打印便于阅读的表示形式。

## 继承自 `BasePromptTemplate` {#inherited-from-BasePromptTemplate}

- <span id="inherited-BasePromptTemplate-input_variables-0"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/input_variables)：列出提示所需的输入变量名。
- <span id="inherited-BasePromptTemplate-optional_variables-1"></span>[`optional_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/optional_variables)：列出占位符或 `MessagesPlaceholder` 对应的可选变量名。
- <span id="inherited-BasePromptTemplate-input_types-2"></span>[`input_types: builtins.dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/input_types)：提示模板所需变量的类型映射。
- <span id="inherited-BasePromptTemplate-output_parser-3"></span>[`output_parser: BaseOutputParser | None`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/output_parser)：指定如何解析语言模型接收到格式化提示后返回的输出。
- <span id="inherited-BasePromptTemplate-partial_variables-4"></span>[`partial_variables: Mapping[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial_variables)：模板中已预先填充的变量字典。
- <span id="inherited-BasePromptTemplate-metadata-5"></span>[`metadata: builtins.dict[str, Any] | None`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/metadata)：用于追踪的元数据。
- <span id="inherited-BasePromptTemplate-tags-6"></span>[`tags: list[str] | None`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/tags)：用于调用链追踪的标签列表。
- <span id="inherited-BasePromptTemplate-model_config-7"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/model_config)
- <span id="inherited-BasePromptTemplate-OutputType-8"></span>[`OutputType: Any`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/OutputType)：返回提示的输出类型。
- <span id="inherited-BasePromptTemplate-validate_variable_names-0"></span>[`validate_variable_names()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/validate_variable_names)：检查变量名是否包含保留名称。
- <span id="inherited-BasePromptTemplate-is_lc_serializable-1"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/is_lc_serializable)：此类可序列化，因此返回 `True`。
- <span id="inherited-BasePromptTemplate-get_input_schema-2"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/get_input_schema)：获取提示的输入模式。
- <span id="inherited-BasePromptTemplate-invoke-3"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/invoke)：调用提示。
- <span id="inherited-BasePromptTemplate-ainvoke-4"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/ainvoke)：异步调用提示。
- <span id="inherited-BasePromptTemplate-format_prompt-5"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/format_prompt)：生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-aformat_prompt-6"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat_prompt)：异步生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-partial-7"></span>[`partial()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial)：返回预填了部分变量的提示模板。
- <span id="inherited-BasePromptTemplate-format-8"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/format)：根据输入格式化提示。
- <span id="inherited-BasePromptTemplate-aformat-9"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat)：根据输入异步格式化提示。
- <span id="inherited-BasePromptTemplate-dict-10"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BasePromptTemplate-asdict-11"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/asdict)：返回提示的字典表示。
- <span id="inherited-BasePromptTemplate-save-12"></span>[`save()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/save)：保存提示。

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为 `Runnable` 设置可在运行时选择的替代项。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化关键字参数时应包含的属性名列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：此类是否支持序列化？
- <span id="inherited-Serializable-lc_id-1"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回这个类用于序列化的唯一标识符。
- <span id="inherited-Serializable-to_json-2"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-3"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：序列化一个标记为「未实现」的对象。

## 继承自 `Runnable` {#inherited-from-Runnable}

- <span id="inherited-Runnable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType: type[Input]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType: type[Output]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：以 Pydantic 模型表示 `Runnable` 接受的输入。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs: list[ConfigurableFieldSpec]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 可配置的字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取可用于验证 `Runnable` 输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取代表 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取可用于验证 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取代表 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：以 Pydantic 模型表示 `Runnable` 接受的配置。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取代表 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：返回此 `Runnable` 的图结构。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示列表。
- <span id="inherited-Runnable-pick-9"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的字典中选取指定的键。
- <span id="inherited-Runnable-assign-10"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：向此 `Runnable` 输出的字典添加新字段。
- <span id="inherited-Runnable-invoke-11"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-ainvoke-12"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-batch-13"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认实现使用线程池执行器并行调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-14"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并行调用 `invoke`。
- <span id="inherited-Runnable-abatch-15"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认实现使用 `asyncio.gather` 并行调用 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-16"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并行调用 `ainvoke`。
- <span id="inherited-Runnable-stream-17"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现会调用 `invoke`。
- <span id="inherited-Runnable-astream-18"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现会调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-19"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式返回回调系统收到的 `Runnable` 输出。
- <span id="inherited-Runnable-astream_events-20"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-21"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-22"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入转换为输出。
- <span id="inherited-Runnable-atransform-23"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入转换为输出。
- <span id="inherited-Runnable-bind-24"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：为 `Runnable` 绑定参数并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-25"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：为 `Runnable` 绑定配置并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-26"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-27"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-28"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-29"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：返回新的 `Runnable`，在原 `Runnable` 抛出异常时进行重试。
- <span id="inherited-Runnable-map-30"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-31"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：为 `Runnable` 添加后备项并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-32"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 相关指南 {#related-docs}

- [以编程方式管理提示](https://docs.langchain.com/langsmith/manage-prompts-programmatically)
