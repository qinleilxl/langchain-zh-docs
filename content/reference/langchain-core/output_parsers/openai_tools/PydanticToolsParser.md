---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser"
title: "PydanticToolsParser"
kind: "class"
descriptionZh: "从 OpenAI 的响应中解析工具调用。"
qualifiedName: "langchain_core.output_parsers.openai_tools.PydanticToolsParser"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L310"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 OpenAI 的响应中解析工具调用。

## 签名 {#signature}

```python
PydanticToolsParser(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `JsonOutputToolsParser`

## 属性 {#properties}

- <span id="member-tools-0"></span>[`tools: Annotated[list[TypeBaseModel], SkipValidation()]`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser/tools)：用于验证工具调用参数的 Pydantic 模型列表。

## 方法 {#methods}

- <span id="member-parse_result-0"></span>[`parse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/PydanticToolsParser/parse_result)：将大语言模型的调用结果解析为 Pydantic 对象列表。

## 继承自 `JsonOutputToolsParser` {#inherited-from-JsonOutputToolsParser}

- <span id="inherited-JsonOutputToolsParser-strict-0"></span>[`strict: bool`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/strict)：是否接受不符合 JSON 规范的字符串。
- <span id="inherited-JsonOutputToolsParser-return_id-1"></span>[`return_id: bool`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/return_id)：是否返回工具调用 ID。
- <span id="inherited-JsonOutputToolsParser-first_tool_only-2"></span>[`first_tool_only: bool`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/first_tool_only)：是否只返回第一个工具调用。
- <span id="inherited-JsonOutputToolsParser-parse-0"></span>[`parse()`](https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/parse)：将大语言模型的调用输出解析为工具调用列表。

## 继承自 `BaseCumulativeTransformOutputParser` {#inherited-from-BaseCumulativeTransformOutputParser}

- <span id="inherited-BaseCumulativeTransformOutputParser-diff-0"></span>[`diff: bool`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseCumulativeTransformOutputParser/diff)：在流式模式中，是否产出上一次与本次解析结果之间的差异。

## 继承自 `BaseTransformOutputParser` {#inherited-from-BaseTransformOutputParser}

- <span id="inherited-BaseTransformOutputParser-transform-0"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseTransformOutputParser/transform)：将输入转换为目标输出格式。
- <span id="inherited-BaseTransformOutputParser-atransform-1"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/output_parsers/transform/BaseTransformOutputParser/atransform)：异步将输入转换为目标输出格式。

## 继承自 `BaseOutputParser` {#inherited-from-BaseOutputParser}

- <span id="inherited-BaseOutputParser-InputType-0"></span>[`InputType: Any`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/InputType)：返回此解析器的输入类型。
- <span id="inherited-BaseOutputParser-OutputType-1"></span>[`OutputType: type[T]`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/OutputType)：返回此解析器的输出类型。
- <span id="inherited-BaseOutputParser-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/invoke)
- <span id="inherited-BaseOutputParser-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/ainvoke)
- <span id="inherited-BaseOutputParser-parse-2"></span>[`parse()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/parse)：将单条字符串形式的模型输出解析为结构化结果。
- <span id="inherited-BaseOutputParser-aparse_result-3"></span>[`aparse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/aparse_result)：将一组候选的模型 `Generation` 对象解析为指定格式。
- <span id="inherited-BaseOutputParser-aparse-4"></span>[`aparse()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/aparse)：异步将单条字符串形式的模型输出解析为结构化结果。
- <span id="inherited-BaseOutputParser-parse_with_prompt-5"></span>[`parse_with_prompt()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/parse_with_prompt)：以输入提示为上下文，解析大语言模型的调用输出。
- <span id="inherited-BaseOutputParser-get_format_instructions-6"></span>[`get_format_instructions()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/get_format_instructions)：指定大语言模型应采用的输出格式。
- <span id="inherited-BaseOutputParser-dict-7"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BaseOutputParser-asdict-8"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/asdict)：返回此输出解析器的字典表示。

## 继承自 `BaseLLMOutputParser` {#inherited-from-BaseLLMOutputParser}

- <span id="inherited-BaseLLMOutputParser-aparse_result-0"></span>[`aparse_result()`](https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseLLMOutputParser/aparse_result)：将一组候选的模型 `Generation` 对象解析为指定格式。

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为 `Runnable` 配置可在运行时选用的替代实现。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应包含在序列化关键字参数中的属性名列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：此类是否支持序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取此 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回此类在序列化时使用的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将对象序列化为表示「未实现」的记录。

## 继承自 `Runnable` {#inherited-from-Runnable}

- <span id="inherited-Runnable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType: type[Input]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType: type[Output]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：以 Pydantic 模型表示此 `Runnable` 接受的输入类型。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs: list[ConfigurableFieldSpec]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取此 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取可用于验证 `Runnable` 输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取描述 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取可用于验证 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取描述 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：以 Pydantic 模型表示此 `Runnable` 接受的配置类型。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取描述 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：返回此 `Runnable` 的图表示。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示列表。
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：通过管道串接多个 `Runnable`。
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选出指定的键。
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：向此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-invoke-12"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-batch-14"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认通过线程池执行器并行调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并行调用 `invoke`。
- <span id="inherited-Runnable-abatch-16"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并行调用 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并行调用 `ainvoke`。
- <span id="inherited-Runnable-stream-18"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现，内部调用 `invoke`。
- <span id="inherited-Runnable-astream-19"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现，内部调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：将 `Runnable` 报告给回调系统的所有输出以流的形式返回。
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-23"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入转换为输出。
- <span id="inherited-Runnable-atransform-24"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入转换为输出。
- <span id="inherited-Runnable-bind-25"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-26"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：将生命周期监听器绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：将异步生命周期监听器绑定到 `Runnable`。
- <span id="inherited-Runnable-with_types-29"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：将输入和输出类型绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-31"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：为 `Runnable` 添加后备实现，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。
