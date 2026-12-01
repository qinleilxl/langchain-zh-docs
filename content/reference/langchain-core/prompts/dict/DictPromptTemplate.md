---
source: https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate
title: DictPromptTemplate
kind: class
descriptionZh: 用字典表示的模板。
qualifiedName: langchain_core.prompts.dict.DictPromptTemplate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/dict.py#L19
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用字典表示的模板。

识别字典中字符串值里的 f-string 或 Mustache 模板变量。

不会识别字典键中的变量。对嵌套结构递归应用此规则。

## 签名 {#signature}

```python
DictPromptTemplate(*args: Any, **kwargs: Any)
```

## 说明 {#description}

**示例：**

```python
prompt = DictPromptTemplate(
    template={
        "type": "text",
        "text": "Hello {name}",
        "metadata": {"source": "{source}"},
    },
    template_format="f-string",
)
prompt.format(name="Alice", source="docs")
# {
#     "type": "text",
#     "text": "Hello Alice",
#     "metadata": {"source": "docs"},
# }
```

## 继承关系 {#extends}

- `RunnableSerializable[dict[str, Any], dict[str, Any]]`

## 属性 {#properties}

- <span id="member-template-0"></span>[`template: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/template)
- <span id="member-template_format-1"></span>[`template_format: Literal['f-string', 'mustache']`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/template_format)
- <span id="member-input_variables-2"></span>[`input_variables: list[str]`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/input_variables)：此字典提示模板使用的输入变量名列表。

## 方法 {#methods}

- <span id="member-validate_template-0"></span>[`validate_template()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/validate_template)：验证模板结构是否只包含安全的变量。
- <span id="member-format-1"></span>[`format()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/format)：根据输入格式化提示。
- <span id="member-aformat-2"></span>[`aformat()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/aformat)：根据输入格式化提示。
- <span id="member-invoke-3"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/invoke)
- <span id="member-is_lc_serializable-4"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/is_lc_serializable)：此类可序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-5"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/get_lc_namespace)：获取 LangChain 对象所属的命名空间。
- <span id="member-pretty_repr-6"></span>[`pretty_repr()`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate/pretty_repr)：便于阅读的表示形式。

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
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回这个类用于序列化的唯一标识符。
- <span id="inherited-Serializable-to_json-1"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：序列化一个标记为「未实现」的对象。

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
