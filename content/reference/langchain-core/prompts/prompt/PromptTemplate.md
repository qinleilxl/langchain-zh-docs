---
source: https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate
title: PromptTemplate
kind: class
descriptionZh: 语言模型的提示模板。
qualifiedName: langchain_core.prompts.prompt.PromptTemplate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/prompt.py#L24
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

语言模型的提示模板。

提示模板由一个字符串模板构成。它接收调用者提供的一组参数，再据此生成语言模型的提示。

模板可以采用 f-string（默认）、Jinja2 或 Mustache 语法。

**安全提示**

优先使用 `template_format='f-string'`，而不是 `template_format='jinja2'`。请勿接收来自不可信来源的 Jinja2 模板，因为它们可能导致执行任意 Python 代码。

自 LangChain 0.0.329 起，默认使用 Jinja2 的 `SandboxedEnvironment` 渲染 Jinja2 模板。沙箱默认启用但可以关闭，只是尽力提供防护，不能保证安全。

即使有沙箱，也不建议使用来自不可信来源的 Jinja2 模板。

## 签名 {#signature}

```python
PromptTemplate(*args: Any, **kwargs: Any)
```

## 说明 {#description}

**示例：**

```python
from langchain_core.prompts import PromptTemplate

# Instantiation using from_template (recommended)
prompt = PromptTemplate.from_template("Say {foo}")
prompt.format(foo="bar")

# Instantiation using initializer
prompt = PromptTemplate(template="Say {foo}")
```

## 继承关系 {#extends}

- `StringPromptTemplate`

## 属性 {#properties}

- <span id="member-lc_attributes-0"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/lc_attributes)
- <span id="member-template-1"></span>[`template: str`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/template)：提示模板。
- <span id="member-template_format-2"></span>[`template_format: PromptTemplateFormat`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/template_format)：提示模板的格式。
- <span id="member-validate_template-3"></span>[`validate_template: bool`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/validate_template)：是否尝试验证模板。

## 方法 {#methods}

- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="member-pre_init_validation-1"></span>[`pre_init_validation()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/pre_init_validation)：检查模板和输入变量是否一致。
- <span id="member-get_input_schema-2"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/get_input_schema)：获取提示的输入模式。
- <span id="member-format-3"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/format)：根据输入格式化提示。
- <span id="member-from_examples-4"></span>[`from_examples()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/from_examples)：使用示例列表及指定的前缀和后缀创建提示。
- <span id="member-from_file-5"></span>[`from_file()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/from_file)：从文件加载提示。
- <span id="member-from_template-6"></span>[`from_template()`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/from_template)：从给定模板加载提示模板。

## 继承自 `StringPromptTemplate` {#inherited-from-StringPromptTemplate}

- <span id="inherited-StringPromptTemplate-format_prompt-0"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate/format_prompt)：根据输入格式化提示。
- <span id="inherited-StringPromptTemplate-aformat_prompt-1"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate/aformat_prompt)：根据输入异步格式化提示。
- <span id="inherited-StringPromptTemplate-pretty_repr-2"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate/pretty_repr)：获取便于阅读的提示表示。
- <span id="inherited-StringPromptTemplate-pretty_print-3"></span>[`pretty_print()`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate/pretty_print)：打印便于阅读的提示表示。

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
- <span id="inherited-BasePromptTemplate-invoke-2"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/invoke)：调用提示。
- <span id="inherited-BasePromptTemplate-ainvoke-3"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/ainvoke)：异步调用提示。
- <span id="inherited-BasePromptTemplate-format_prompt-4"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/format_prompt)：生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-aformat_prompt-5"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat_prompt)：异步生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-partial-6"></span>[`partial()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial)：返回预填了部分变量的提示模板。
- <span id="inherited-BasePromptTemplate-aformat-7"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat)：根据输入异步格式化提示。
- <span id="inherited-BasePromptTemplate-dict-8"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BasePromptTemplate-asdict-9"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/asdict)：返回提示的字典表示。
- <span id="inherited-BasePromptTemplate-save-10"></span>[`save()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/save)：保存提示。

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为 `Runnable` 设置可在运行时选择的替代项。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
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
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取代表 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-2"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取可用于验证 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-3"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取代表 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-4"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：以 Pydantic 模型表示 `Runnable` 接受的配置。
- <span id="inherited-Runnable-get_config_jsonschema-5"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取代表 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-6"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：返回此 `Runnable` 的图结构。
- <span id="inherited-Runnable-get_prompts-7"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示列表。
- <span id="inherited-Runnable-pipe-8"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：用管道组合多个 `Runnable`。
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

- [AI21LLM 集成](https://docs.langchain.com/oss/python/integrations/llms/ai21)
- [AnthropicLLM 集成](https://docs.langchain.com/oss/python/integrations/llms/anthropic)
- [Docling 集成](https://docs.langchain.com/oss/python/integrations/document_loaders/docling)
- [Gemini Enterprise Agent Platform 集成](https://docs.langchain.com/oss/python/integrations/llms/google_vertex_ai)
- [Gemini Enterprise Agent Platform 重排器集成](https://docs.langchain.com/oss/python/integrations/document_transformers/google_cloud_vertexai_rerank)
