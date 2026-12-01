---
source: https://reference.langchain.com/python/langchain-core/language_models/fake/FakeListLLM
title: FakeListLLM
kind: class
descriptionZh: 用于测试的模拟 LLM。
qualifiedName: langchain_core.language_models.fake.FakeListLLM
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/fake.py#L19
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于测试的模拟 LLM。

## 签名 {#signature}

```python
FakeListLLM(*args: Any, **kwargs: Any)
```

## 继承关系 {#extends}

- `LLM`

## 属性 {#properties}

- <span id="member-responses-0"></span>[`responses: list[str]`](https://reference.langchain.com/python/langchain-core/language_models/fake/FakeListLLM/responses)：要按顺序返回的响应列表。
- <span id="member-sleep-1"></span>[`sleep: float | None`](https://reference.langchain.com/python/langchain-core/language_models/fake/FakeListLLM/sleep)：两次响应之间的休眠时间，单位为秒。
- <span id="member-i-2"></span>[`i: int`](https://reference.langchain.com/python/langchain-core/language_models/fake/FakeListLLM/i)：每次调用模型后，此内部计数器会递增。

## 继承自 `BaseLLM` {#inherited-from-BaseLLM}

- <span id="inherited-BaseLLM-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/model_config)
- <span id="inherited-BaseLLM-OutputType-1"></span>[`OutputType: type[str]`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/OutputType)：获取此 `Runnable` 的输出类型。
- <span id="inherited-BaseLLM-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/invoke)
- <span id="inherited-BaseLLM-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/ainvoke)
- <span id="inherited-BaseLLM-batch-2"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/batch)
- <span id="inherited-BaseLLM-abatch-3"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/abatch)
- <span id="inherited-BaseLLM-stream-4"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/stream)
- <span id="inherited-BaseLLM-astream-5"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/astream)
- <span id="inherited-BaseLLM-generate_prompt-6"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/generate_prompt)
- <span id="inherited-BaseLLM-agenerate_prompt-7"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/agenerate_prompt)
- <span id="inherited-BaseLLM-generate-8"></span>[`generate()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/generate)：将一组提示传给模型，返回生成结果。
- <span id="inherited-BaseLLM-agenerate-9"></span>[`agenerate()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/agenerate)：异步将一组提示传给模型，返回生成结果。
- <span id="inherited-BaseLLM-dict-10"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/dict)：已弃用，请改用 `asdict()`。
- <span id="inherited-BaseLLM-asdict-11"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/asdict)：以字典形式返回此 LLM。
- <span id="inherited-BaseLLM-save-12"></span>[`save()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/save)：保存此 LLM。

## 继承自 `BaseLanguageModel` {#inherited-from-BaseLanguageModel}

- <span id="inherited-BaseLanguageModel-cache-0"></span>[`cache: BaseCache | bool | None`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/cache)：是否缓存响应。
- <span id="inherited-BaseLanguageModel-verbose-1"></span>[`verbose: bool`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/verbose)：是否打印响应文本。
- <span id="inherited-BaseLanguageModel-callbacks-2"></span>[`callbacks: Callbacks`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/callbacks)：添加到运行跟踪的回调。
- <span id="inherited-BaseLanguageModel-tags-3"></span>[`tags: list[str] | None`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/tags)：添加到运行跟踪的标签。
- <span id="inherited-BaseLanguageModel-metadata-4"></span>[`metadata: builtins.dict[str, Any] | None`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/metadata)：添加到运行跟踪的元数据。
- <span id="inherited-BaseLanguageModel-custom_get_token_ids-5"></span>[`custom_get_token_ids: Callable[[str], list[int]] | None`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/custom_get_token_ids)：用于统计 token 数的可选编码器。
- <span id="inherited-BaseLanguageModel-model_config-6"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_config)
- <span id="inherited-BaseLanguageModel-InputType-7"></span>[`InputType: TypeAlias`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/InputType)：获取此 `Runnable` 的输入类型。
- <span id="inherited-BaseLanguageModel-model_post_init-0"></span>[`model_post_init()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_post_init)：在 `__init__` 之后自动调用的 Pydantic V2 生命周期钩子。
- <span id="inherited-BaseLanguageModel-set_verbose-1"></span>[`set_verbose()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/set_verbose)：如果 verbose 为 `None`，则为其设置值。
- <span id="inherited-BaseLanguageModel-generate_prompt-2"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/generate_prompt)：将一组提示传给模型，返回生成结果。
- <span id="inherited-BaseLanguageModel-agenerate_prompt-3"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/agenerate_prompt)：异步将一组提示传给模型，返回模型的生成结果。
- <span id="inherited-BaseLanguageModel-with_structured_output-4"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/with_structured_output)：此类未实现此方法。
- <span id="inherited-BaseLanguageModel-get_token_ids-5"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_token_ids)：按顺序返回文本中各 token 的 ID。
- <span id="inherited-BaseLanguageModel-get_num_tokens-6"></span>[`get_num_tokens()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens)：获取文本中的 token 数。
- <span id="inherited-BaseLanguageModel-get_num_tokens_from_messages-7"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens_from_messages)：获取消息中的 token 数。

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：该 `Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将此 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：配置可在运行时切换的备选 `Runnable`。

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：从构造参数名称到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应包含在序列化关键字参数中的属性名列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：此类是否可序列化？
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取此 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回用于序列化的类唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：序列化表示「未实现」的对象。

## 继承自 `Runnable` {#inherited-from-Runnable}

- <span id="inherited-Runnable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：该 `Runnable` 的名称，用于调试和跟踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType: type[Input]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType: type[Output]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出架构。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs: list[ConfigurableFieldSpec]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取此 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取可用于校验此 `Runnable` 输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示此 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取可用于校验此 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示此 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：返回此 `Runnable` 的图表示。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示列表。
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串成管道。
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为输出 `dict` 添加字段。
- <span id="inherited-Runnable-invoke-12"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为一个输出。
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为一个输出。
- <span id="inherited-Runnable-batch-14"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认实现通过线程池并行执行 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并行执行 `invoke`。
- <span id="inherited-Runnable-abatch-16"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认实现通过 `asyncio.gather` 并行执行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并行执行 `ainvoke`。
- <span id="inherited-Runnable-stream-18"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现调用 `invoke`。
- <span id="inherited-Runnable-astream-19"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式返回由回调系统报告的某个 `Runnable` 的全部输出。
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-23"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入转换为输出。
- <span id="inherited-Runnable-atransform-24"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入转换为输出。
- <span id="inherited-Runnable-bind-25"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-26"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：将生命周期监听器绑定到 `Runnable`，返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：将异步生命周期监听器绑定到 `Runnable`。
- <span id="inherited-Runnable-with_types-29"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-31"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：为 `Runnable` 添加回退项，返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。
