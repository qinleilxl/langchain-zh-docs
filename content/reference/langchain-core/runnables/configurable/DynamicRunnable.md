---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable
title: DynamicRunnable
kind: class
descriptionZh: 可以在运行时动态配置、也可以序列化的 `Runnable`。
qualifiedName: langchain_core.runnables.configurable.DynamicRunnable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L50
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可以在运行时动态配置、也可以序列化的 `Runnable`。

应通过 `Runnable` 的 `configurable_fields` 或 `configurable_alternatives` 创建 `DynamicRunnable`。

## 签名 {#signature}

```python
class DynamicRunnable(RunnableSerializable[Input, Output]):
    ...

def DynamicRunnable(self, *args: Any, **kwargs: Any) -> None:
    ...
```

## 继承关系 {#extends}

- `RunnableSerializable[Input, Output]`

## 继承的成员 {#inherited-members}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)
- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造函数参数名到密钥标识符的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应纳入序列化关键字参数的属性名称列表。
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回序列化时用于标识此类的唯一标识符。
- <span id="inherited-Serializable-to_json-1"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将表示“不支持序列化”的对象序列化。
- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-input_schema-1"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 所接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-2"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-3"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_jsonschema-2"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-3"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-4"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_prompts-5"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-6"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-7"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-8"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-batch_as_completed-9"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch_as_completed-10"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-11"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-12"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-13"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-bind-14"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-15"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-16"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-17"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-18"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-19"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-20"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-21"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-default-0"></span>[`default`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/default)：未另作选择时使用的默认 `Runnable`。
- <span id="member-config-1"></span>[`config`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/config)：要使用的运行配置。
- <span id="member-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/model_config)
- <span id="member-InputType-3"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/InputType)
- <span id="member-OutputType-4"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/OutputType)

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="member-get_input_schema-2"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_input_schema)
- <span id="member-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_output_schema)
- <span id="member-get_graph-4"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_graph)
- <span id="member-with_config-5"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/with_config)
- <span id="member-prepare-6"></span>[`prepare`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/prepare)：为调用准备 `Runnable`。
- <span id="member-invoke-7"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/invoke)
- <span id="member-ainvoke-8"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/ainvoke)
- <span id="member-batch-9"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/batch)
- <span id="member-abatch-10"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/abatch)
- <span id="member-stream-11"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/stream)
- <span id="member-astream-12"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/astream)
- <span id="member-transform-13"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/transform)
- <span id="member-atransform-14"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/atransform)
