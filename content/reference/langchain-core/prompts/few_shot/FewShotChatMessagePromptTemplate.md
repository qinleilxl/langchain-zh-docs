---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate
title: FewShotChatMessagePromptTemplate
kind: class
descriptionZh: 支持少样本示例的聊天提示模板。
qualifiedName: langchain_core.prompts.few_shot.FewShotChatMessagePromptTemplate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot.py#L261
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

支持少样本示例的聊天提示模板。

此提示模板生成一个消息列表，依次包含前缀消息、示例消息和后缀消息。

这种结构可构造在中间插入示例的对话，例如：

```txt
System: You are a helpful AI Assistant

Human: What is 2+2?

AI: 4

Human: What is 2+3?

AI: 5

Human: What is 4+4?
```

可以使用固定示例列表，也可以根据输入动态选取示例。

## 签名 {#signature}

```python
FewShotChatMessagePromptTemplate(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `BaseChatPromptTemplate`
- `_FewShotPromptTemplateMixin`

## 属性 {#properties}

- <span id="member-input_variables-0"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/input_variables)：传给 `example_selector` 的变量名列表，仅在提供示例选择器时使用。
- <span id="member-example_prompt-1"></span>[`example_prompt: BaseMessagePromptTemplate | BaseChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/example_prompt)：用于格式化各个示例的类。
- <span id="member-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/model_config)

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/is_lc_serializable)：此类不可序列化，因此返回 `False`。
- <span id="member-format_messages-1"></span>[`format_messages()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/format_messages)：使用关键字参数格式化出一组消息。
- <span id="member-aformat_messages-2"></span>[`aformat_messages()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/aformat_messages)：使用关键字参数异步格式化出一组消息。
- <span id="member-format-3"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/format)：根据输入格式化提示并生成字符串。
- <span id="member-aformat-4"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/aformat)：根据输入异步格式化提示并生成字符串。
- <span id="member-pretty_repr-5"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate/pretty_repr)：返回便于阅读的提示模板表示。

## 继承自 `BaseChatPromptTemplate` {#inherited-from-BaseChatPromptTemplate}

- <span id="inherited-BaseChatPromptTemplate-lc_attributes-0"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/lc_attributes)
- <span id="inherited-BaseChatPromptTemplate-format_prompt-0"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/format_prompt)：格式化提示。
- <span id="inherited-BaseChatPromptTemplate-aformat_prompt-1"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat_prompt)：异步格式化提示。
- <span id="inherited-BaseChatPromptTemplate-pretty_print-2"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/pretty_print)：打印便于阅读的表示形式。

## 继承自 `BasePromptTemplate` {#inherited-from-BasePromptTemplate}

- <span id="inherited-BasePromptTemplate-optional_variables-0"></span>[`optional_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/optional_variables)：列出占位符或 `MessagesPlaceholder` 对应的可选变量名。
- <span id="inherited-BasePromptTemplate-input_types-1"></span>[`input_types: builtins.dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/input_types)：提示模板所需变量的类型映射。
- <span id="inherited-BasePromptTemplate-output_parser-2"></span>[`output_parser: BaseOutputParser | None`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/output_parser)：指定如何解析语言模型接收到格式化提示后返回的输出。
- <span id="inherited-BasePromptTemplate-partial_variables-3"></span>[`partial_variables: Mapping[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial_variables)：模板中已预先填充的变量字典。
- <span id="inherited-BasePromptTemplate-metadata-4"></span>[`metadata: builtins.dict[str, Any] | None`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/metadata)：用于追踪的元数据。
- <span id="inherited-BasePromptTemplate-tags-5"></span>[`tags: list[str] | None`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/tags)：用于调用链追踪的标签列表。
- <span id="inherited-BasePromptTemplate-OutputType-6"></span>[`OutputType: Any`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/OutputType)：返回提示的输出类型。
- <span id="inherited-BasePromptTemplate-validate_variable_names-0"></span>[`validate_variable_names()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/validate_variable_names)：检查变量名是否包含保留名称。
- <span id="inherited-BasePromptTemplate-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="inherited-BasePromptTemplate-get_input_schema-2"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/get_input_schema)：获取提示的输入模式。
- <span id="inherited-BasePromptTemplate-invoke-3"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/invoke)：调用提示。
- <span id="inherited-BasePromptTemplate-ainvoke-4"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/ainvoke)：异步调用提示。
- <span id="inherited-BasePromptTemplate-format_prompt-5"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/format_prompt)：生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-aformat_prompt-6"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat_prompt)：异步生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-partial-7"></span>[`partial()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial)：返回预填了部分变量的提示模板。
- <span id="inherited-BasePromptTemplate-dict-8"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BasePromptTemplate-asdict-9"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/asdict)：返回提示的字典表示。
- <span id="inherited-BasePromptTemplate-save-10"></span>[`save()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/save)：保存提示。

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为 `Runnable` 设置可在运行时选择的替代项。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化关键字参数时应包含的属性名列表。
- <span id="inherited-Serializable-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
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

## 示例 {#examples}

使用与前文对话一致的固定示例列表。

```python
from langchain_core.prompts import (
    FewShotChatMessagePromptTemplate,
    ChatPromptTemplate,
)

examples = [
    {"input": "2+2", "output": "4"},
    {"input": "2+3", "output": "5"},
]

example_prompt = ChatPromptTemplate.from_messages(
    [
        ("human", "What is {input}?"),
        ("ai", "{output}"),
    ]
)

few_shot_prompt = FewShotChatMessagePromptTemplate(
    examples=examples,
    # This is a prompt template used to format each individual example.
    example_prompt=example_prompt,
)

final_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", "You are a helpful AI Assistant"),
        few_shot_prompt,
        ("human", "{input}"),
    ]
)
final_prompt.format(input="What is 4+4?")
```

根据输入动态选取示例。以下为固定版本源码中的示例，保留原有导入和模型名称；在当前环境使用时，应检查集成包及导入路径。

```python
from langchain_core.prompts import SemanticSimilarityExampleSelector
from langchain_core.embeddings import OpenAIEmbeddings
from langchain_core.vectorstores import Chroma

examples = [
    {"input": "2+2", "output": "4"},
    {"input": "2+3", "output": "5"},
    {"input": "2+4", "output": "6"},
    # ...
]

to_vectorize = [" ".join(example.values()) for example in examples]
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_texts(to_vectorize, embeddings, metadatas=examples)
example_selector = SemanticSimilarityExampleSelector(vectorstore=vectorstore)

from langchain_core import SystemMessage
from langchain_core.prompts import HumanMessagePromptTemplate
from langchain_core.prompts.few_shot import FewShotChatMessagePromptTemplate

few_shot_prompt = FewShotChatMessagePromptTemplate(
    # Which variable(s) will be passed to the example selector.
    input_variables=["input"],
    example_selector=example_selector,
    # Define how each example will be formatted.
    # In this case, each example will become 2 messages:
    # 1 human, and 1 AI
    example_prompt=(
        HumanMessagePromptTemplate.from_template("{input}")
        + AIMessagePromptTemplate.from_template("{output}")
    ),
)
# Define the overall prompt.
final_prompt = (
    SystemMessagePromptTemplate.from_template("You are a helpful AI Assistant")
    + few_shot_prompt
    + HumanMessagePromptTemplate.from_template("{input}")
)
# Show the prompt
print(final_prompt.format_messages(input="What's 3+3?"))  # noqa: T201

# Use within an LLM
from langchain_anthropic import ChatAnthropic

chain = final_prompt | ChatAnthropic(model="claude-sonnet-5")
chain.invoke({"input": "What's 3+3?"})
```
