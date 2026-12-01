---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase
title: RunnableBindingBase
kind: class
descriptionZh: 将调用连同一组 `**kwargs` 委托给另一个 `Runnable` 的可运行组件。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5838
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将调用连同一组 `**kwargs` 委托给另一个 `Runnable` 的可运行组件。

只有在创建使用不同 `__init__` 参数的 `RunnableBinding` 子类时，才需要直接使用此类。

有关详细说明，请参阅 [`RunnableBinding`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding)。

## 签名 {#signature}

```python
class RunnableBindingBase(RunnableSerializable[Input, Output]):
    ...

def RunnableBindingBase(self, *, bound: Runnable[Input, Output], kwargs: Mapping[str, Any] | None=None, config: RunnableConfig | None=None, config_factories: list[Callable[[RunnableConfig], RunnableConfig]] | None=None, custom_input_type: type[Input] | BaseModel | None=None, custom_output_type: type[Output] | BaseModel | None=None, **other_kwargs: Any) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="bound"></span>`bound` | `Runnable[Input, Output]` | 是 | 此 `Runnable` 将调用委托给该底层 `Runnable`。 |
| <span id="kwargs"></span>`kwargs` | `Mapping[str, Any] \| None` | 否 | 可选的关键字参数。运行底层 `Runnable` 时传入，例如调用 `invoke`、`batch`、`transform`、`stream` 或对应的异步方法。 默认值：`None`。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 要绑定到底层 `Runnable` 的可选配置。 默认值：`None`。 |
| <span id="config_factories"></span>`config_factories` | `list[Callable[[RunnableConfig], RunnableConfig]] \| None` | 否 | 可选的配置工厂列表。绑定配置之前先使用这些工厂处理配置。 默认值：`None`。 |
| <span id="custom_input_type"></span>`custom_input_type` | `type[Input] \| BaseModel \| None` | 否 | 如需用自定义类型覆盖底层 `Runnable` 的输入类型，可传入此参数。 默认值：`None`。 |
| <span id="custom_output_type"></span>`custom_output_type` | `type[Output] \| BaseModel \| None` | 否 | 如需用自定义类型覆盖底层 `Runnable` 的输出类型，可传入此参数。 默认值：`None`。 |
| <span id="other_kwargs"></span>`**other_kwargs` | `Any` | 否 | 将其他关键字参数解包后传给基类。 |

## 继承关系 {#extends}

- `RunnableSerializable[Input, Output]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, *, bound: Runnable[Input, Output], kwargs: Mapping[str, Any] | None=None, config: RunnableConfig | None=None, config_factories: list[Callable[[RunnableConfig], RunnableConfig]] | None=None, custom_input_type: type[Input] | BaseModel | None=None, custom_output_type: type[Output] | BaseModel | None=None, **other_kwargs: Any) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `bound` | `Runnable[Input, Output]` |
| `kwargs` | `Mapping[str, Any] \| None` |
| `config` | `RunnableConfig \| None` |
| `config_factories` | `list[Callable[[RunnableConfig], RunnableConfig]] \| None` |
| `custom_input_type` | `type[Input] \| BaseModel \| None` |
| `custom_output_type` | `type[Output] \| BaseModel \| None` |
| `other_kwargs` | `Any` |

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
- <span id="inherited-Runnable-get_input_jsonschema-0"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_jsonschema-1"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-2"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-3"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_prompts-4"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-5"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-6"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-7"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-astream_log-8"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-bind-9"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-10"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-11"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-12"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-13"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-14"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-15"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-16"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-17"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-bound-0"></span>[`bound`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/bound)：此包装器把调用委托给该底层 `Runnable`。
- <span id="member-kwargs-1"></span>[`kwargs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/kwargs)：运行时传给底层 `Runnable` 的关键字参数。
- <span id="member-config-2"></span>[`config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config)：要绑定到底层 `Runnable` 的配置。
- <span id="member-config_factories-3"></span>[`config_factories`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_factories)：要绑定到底层 `Runnable` 的配置工厂。
- <span id="member-custom_input_type-4"></span>[`custom_input_type`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_input_type)：使用自定义类型覆盖底层 `Runnable` 的输入类型。
- <span id="member-custom_output_type-5"></span>[`custom_output_type`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_output_type)：使用自定义类型覆盖底层 `Runnable` 的输出类型。
- <span id="member-model_config-6"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/model_config)
- <span id="member-InputType-7"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/InputType)
- <span id="member-OutputType-8"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/OutputType)
- <span id="member-config_specs-9"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_specs)

## 方法 {#methods}

- <span id="member-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_name)
- <span id="member-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_input_schema)
- <span id="member-get_output_schema-2"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_output_schema)
- <span id="member-get_graph-3"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_graph)
- <span id="member-is_lc_serializable-4"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-5"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="member-invoke-6"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/invoke)
- <span id="member-ainvoke-7"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/ainvoke)
- <span id="member-batch-8"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch)
- <span id="member-abatch-9"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch)
- <span id="member-batch_as_completed-10"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch_as_completed)
- <span id="member-abatch_as_completed-11"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch_as_completed)
- <span id="member-stream-12"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream)
- <span id="member-astream-13"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream)
- <span id="member-stream_events-14"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream_events)：合并已绑定的关键字参数，再把 `stream_events` 调用转发给被绑定的组件。
- <span id="member-astream_events-15"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream_events)：合并已绑定的关键字参数，再把 `astream_events` 调用转发给被绑定的组件。
- <span id="member-transform-16"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/transform)
- <span id="member-atransform-17"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/atransform)
