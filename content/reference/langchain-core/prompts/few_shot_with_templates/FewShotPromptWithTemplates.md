---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates
title: FewShotPromptWithTemplates
kind: class
descriptionZh: 包含少样本示例的提示模板。
qualifiedName: langchain_core.prompts.few_shot_with_templates.FewShotPromptWithTemplates
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot_with_templates.py#L18
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

包含少样本示例的提示模板。

## 签名 {#signature}

```python
FewShotPromptWithTemplates(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `StringPromptTemplate`

## 属性 {#properties}

- <span id="member-examples-0"></span>[`examples: list[dict[str, Any]] | None`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/examples)：要放入提示中的示例。
- <span id="member-example_selector-1"></span>[`example_selector: BaseExampleSelector | None`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/example_selector)：用于选取要放入提示中的示例的 `ExampleSelector`。
- <span id="member-example_prompt-2"></span>[`example_prompt: PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/example_prompt)：用于格式化单个示例的 `PromptTemplate`。
- <span id="member-suffix-3"></span>[`suffix: StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/suffix)：用于生成示例之后的提示后缀的 `PromptTemplate`。
- <span id="member-example_separator-4"></span>[`example_separator: str`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/example_separator)：连接前缀、示例和后缀的分隔字符串。
- <span id="member-prefix-5"></span>[`prefix: StringPromptTemplate | None`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/prefix)：用于生成示例之前的提示前缀的 `PromptTemplate`。
- <span id="member-template_format-6"></span>[`template_format: PromptTemplateFormat`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/template_format)：提示模板的格式。
- <span id="member-validate_template-7"></span>[`validate_template: bool`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/validate_template)：是否尝试验证模板。
- <span id="member-model_config-8"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/model_config)

## 方法 {#methods}

- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="member-check_examples_and_selector-1"></span>[`check_examples_and_selector()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/check_examples_and_selector)：检查是否在 `examples` 和 `example_selector` 中恰好提供了一项。
- <span id="member-template_is_valid-2"></span>[`template_is_valid()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/template_is_valid)：检查前缀、后缀和输入变量是否一致。
- <span id="member-format-3"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/format)：根据输入格式化提示。
- <span id="member-aformat-4"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/aformat)：根据输入异步格式化提示。
- <span id="member-save-5"></span>[`save()`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/save)（已弃用）：将提示保存到文件。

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
- <span id="inherited-BasePromptTemplate-OutputType-7"></span>[`OutputType: Any`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/OutputType)：返回提示的输出类型。
- <span id="inherited-BasePromptTemplate-validate_variable_names-0"></span>[`validate_variable_names()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/validate_variable_names)：检查变量名是否包含保留名称。
- <span id="inherited-BasePromptTemplate-is_lc_serializable-1"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/is_lc_serializable)：此类可序列化，因此返回 `True`。
- <span id="inherited-BasePromptTemplate-get_input_schema-2"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/get_input_schema)：获取提示的输入模式。
- <span id="inherited-BasePromptTemplate-invoke-3"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/invoke)：调用提示。
- <span id="inherited-BasePromptTemplate-ainvoke-4"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/ainvoke)：异步调用提示。
- <span id="inherited-BasePromptTemplate-format_prompt-5"></span>[`format_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/format_prompt)：生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-aformat_prompt-6"></span>[`aformat_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/aformat_prompt)：异步生成 `PromptValue`。
- <span id="inherited-BasePromptTemplate-partial-7"></span>[`partial()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial)：返回预填了部分变量的提示模板。
- <span id="inherited-BasePromptTemplate-dict-8"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BasePromptTemplate-asdict-9"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/asdict)：返回提示的字典表示。

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为 `Runnable` 设置可在运行时选择的替代项。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造函数的参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化关键字参数时应包含的属性名列表。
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
