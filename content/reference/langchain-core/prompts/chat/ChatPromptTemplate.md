---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate
title: ChatPromptTemplate
kind: class
descriptionZh: 适用于聊天模型的提示模板。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L795
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

适用于聊天模型的提示模板。

用于为聊天模型创建灵活、可复用的提示模板。

**示例**

```python
from langchain_core.prompts import ChatPromptTemplate

template = ChatPromptTemplate(
    [
        ("system", "You are a helpful AI bot. Your name is {name}."),
        ("human", "Hello, how are you doing?"),
        ("ai", "I'm doing well, thanks!"),
        ("human", "{user_input}"),
    ]
)

prompt_value = template.invoke(
    {
        "name": "Bob",
        "user_input": "What is your name?",
    }
)
# Output:
# ChatPromptValue(
#    messages=[
#        SystemMessage(content='You are a helpful AI bot. Your name is Bob.'),
#        HumanMessage(content='Hello, how are you doing?'),
#        AIMessage(content="I'm doing well, thanks!"),
#        HumanMessage(content='What is your name?')
#    ]
# )
```

**消息占位符**

```python
# In addition to Human/AI/Tool/Function messages,
# you can initialize the template with a MessagesPlaceholder
# either using the class directly or with the shorthand tuple syntax:

template = ChatPromptTemplate(
    [
        ("system", "You are a helpful AI bot."),
        # Means the template will receive an optional list of messages under
        # the "conversation" key
        ("placeholder", "{conversation}"),
        # Equivalently:
        # MessagesPlaceholder(variable_name="conversation", optional=True)
    ]
)

prompt_value = template.invoke(
    {
        "conversation": [
            ("human", "Hi!"),
            ("ai", "How can I assist you today?"),
            ("human", "Can you make me an ice cream sundae?"),
            ("ai", "No."),
        ]
    }
)

# Output:
# ChatPromptValue(
#    messages=[
#        SystemMessage(content='You are a helpful AI bot.'),
#        HumanMessage(content='Hi!'),
#        AIMessage(content='How can I assist you today?'),
#        HumanMessage(content='Can you make me an ice cream sundae?'),
#        AIMessage(content='No.'),
#    ]
# )
```

**单变量模板**

如果模板只有一个输入变量，例如 `'{user_input}'`，调用时可以传入非字典对象，模板会把该对象代入唯一的变量。

```python
from langchain_core.prompts import ChatPromptTemplate

template = ChatPromptTemplate(
    [
        ("system", "You are a helpful AI bot. Your name is Carl."),
        ("human", "{user_input}"),
    ]
)

prompt_value = template.invoke("Hello, there!")
# Equivalent to
# prompt_value = template.invoke({"user_input": "Hello, there!"})

# Output:
#  ChatPromptValue(
#     messages=[
#         SystemMessage(content='You are a helpful AI bot. Your name is Carl.'),
#         HumanMessage(content='Hello, there!'),
#     ]
# )
```

## 签名 {#signature}

```python
ChatPromptTemplate(
    messages: Sequence[MessageLikeRepresentation],
    *,
    template_format: PromptTemplateFormat='f-string',
    **kwargs: Any,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[MessageLikeRepresentation]` | 是 | 消息表示的序列。可使用 `BaseMessagePromptTemplate`、`BaseMessage`、`(消息类型, 模板)` 二元组（例如 `('human', '{user_input}')`）、`(消息类, 模板)` 二元组，或作为 `('human', template)` 简写的字符串（例如 `'{user_input}'`）。 |
| <span id="template_format"></span>`template_format` | `PromptTemplateFormat` | 否 | 模板格式。 默认值：`'f-string'`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给 `BasePromptTemplate` 的其他关键字参数，包括 `input_variables`（必填输入变量名）、`optional_variables`（自动从提示推断的可选占位变量名，无需提供）、`partial_variables`（提前填入模板、每次调用时无需重复传入的变量字典）、`validate_template`（是否验证模板）和 `input_types`（各输入变量的类型字典，未指定时均按字符串处理）。 |

## 继承关系 {#extends}

- `BaseChatPromptTemplate`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    messages: Sequence[MessageLikeRepresentation],
    *,
    template_format: PromptTemplateFormat='f-string',
    **kwargs: Any,
) -> None: ...
```

| 名称 | 类型 |
| --- | --- |
| `messages` | `Sequence[MessageLikeRepresentation]` |
| `template_format` | `PromptTemplateFormat` |
| `**kwargs` | `Any` |

## 属性 {#properties}

- <span id="member-messages-0"></span>[`messages: Annotated[list[MessageLike], SkipValidation()]`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/messages)：消息列表，可同时包含消息提示模板和现成的消息。
- <span id="member-validate_template-1"></span>[`validate_template: bool`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/validate_template)：是否尝试验证模板。

## 方法 {#methods}

- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="member-validate_input_variables-1"></span>[`validate_input_variables()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/validate_input_variables)：验证输入变量。
- <span id="member-from_template-2"></span>[`from_template()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/from_template)：从模板字符串创建聊天提示模板。
- <span id="member-from_messages-3"></span>[`from_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/from_messages)：用多种格式的消息创建聊天提示模板。
- <span id="member-format_messages-4"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/format_messages)：将聊天模板格式化为最终消息列表。
- <span id="member-aformat_messages-5"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/aformat_messages)：异步将聊天模板格式化为最终消息列表。
- <span id="member-partial-6"></span>[`partial()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/partial)：获取已预填部分输入变量的新 `ChatPromptTemplate`。
- <span id="member-append-7"></span>[`append()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/append)：将一条消息追加到聊天模板末尾。
- <span id="member-extend-8"></span>[`extend()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/extend)：将一组消息追加到聊天模板。
- <span id="member-pretty_repr-9"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/pretty_repr)：便于阅读的表示形式。
- <span id="member-save-10"></span>[`save()`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/save)（已弃用）：将提示保存到文件。

## 继承自 `BaseChatPromptTemplate` {#inherited-from-BaseChatPromptTemplate}

- <span id="inherited-BaseChatPromptTemplate-lc_attributes-0"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/lc_attributes)
- <span id="inherited-BaseChatPromptTemplate-format-0"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format)：将聊天模板格式化为字符串。
- <span id="inherited-BaseChatPromptTemplate-aformat-1"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat)：异步将聊天模板格式化为字符串。
- <span id="inherited-BaseChatPromptTemplate-format_prompt-2"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format_prompt)：格式化提示。
- <span id="inherited-BaseChatPromptTemplate-aformat_prompt-3"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat_prompt)：异步格式化提示。
- <span id="inherited-BaseChatPromptTemplate-pretty_print-4"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/pretty_print)：打印便于阅读的表示形式。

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
- <span id="inherited-BasePromptTemplate-format-7"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/format)：根据输入格式化提示。
- <span id="inherited-BasePromptTemplate-aformat-8"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat)：根据输入异步格式化提示。
- <span id="inherited-BasePromptTemplate-dict-9"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BasePromptTemplate-asdict-10"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/asdict)：返回提示的字典表示。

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
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：用管道组合多个 `Runnable`。
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的字典中选取指定的键。
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：向此 `Runnable` 输出的字典添加新字段。
- <span id="inherited-Runnable-invoke-12"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-batch-14"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认实现使用线程池执行器并行调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并行调用 `invoke`。
- <span id="inherited-Runnable-abatch-16"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认实现使用 `asyncio.gather` 并行调用 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并行调用 `ainvoke`。
- <span id="inherited-Runnable-stream-18"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现会调用 `invoke`。
- <span id="inherited-Runnable-astream-19"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现会调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式返回回调系统收到的 `Runnable` 输出。
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-23"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入转换为输出。
- <span id="inherited-Runnable-atransform-24"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入转换为输出。
- <span id="inherited-Runnable-bind-25"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：为 `Runnable` 绑定参数并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-26"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：为 `Runnable` 绑定配置并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-29"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：返回新的 `Runnable`，在原 `Runnable` 抛出异常时进行重试。
- <span id="inherited-Runnable-map-31"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：为 `Runnable` 添加后备项并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 相关指南 {#related-docs}

- [如何评估 Runnable](https://docs.langchain.com/langsmith/langchain-runnable)
- [以编程方式管理提示](https://docs.langchain.com/langsmith/manage-prompts-programmatically)
- [使用 OpenTelemetry Gateway 架构隐藏敏感数据](https://docs.langchain.com/langsmith/otel-gateway-trace-redaction)
- [结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output)
- [追踪 LangChain 智能体（Python 和 JS/TS）](https://docs.langchain.com/langsmith/trace-with-langchain)
