---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding
title: RunnableBinding
kind: class
descriptionZh: 为 `Runnable` 包装额外功能。
qualifiedName: langchain_core.runnables.base.RunnableBinding
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6365
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为 `Runnable` 包装额外功能。

可以把 `RunnableBinding` 看作可运行组件的装饰器。它在添加额外功能的同时，保留 `Runnable` 的批处理、流式输出和异步调用能力。

任何继承自 `Runnable` 的类都可以绑定到 `RunnableBinding`。可运行组件提供一组标准方法，用来创建具有附加功能的 `RunnableBinding` 或其子类，例如 `RunnableRetry`、`RunnableWithFallbacks`。

这些方法包括：

- `bind`：绑定运行时传给底层 `Runnable` 的关键字参数。
- `with_config`：绑定运行时传给底层 `Runnable` 的配置。
- `with_listeners`：为底层 `Runnable` 绑定生命周期监听器。
- `with_types`：覆盖底层 `Runnable` 的输入和输出类型。
- `with_retry`：为底层 `Runnable` 绑定重试策略。
- `with_fallbacks`：为底层 `Runnable` 绑定后备策略。

示例：用 `bind` 绑定运行时传给底层 `Runnable` 的关键字参数。

```python
# Create a Runnable binding that invokes the chat model with the
# additional kwarg `stop=['-']` when running it.
from langchain_openai import ChatOpenAI

model = ChatOpenAI()
model.invoke('Say "Parrot-MAGIC"', stop=["-"])  # Should return `Parrot`
# Using it the easy way via `bind` method which returns a new
# RunnableBinding
runnable_binding = model.bind(stop=["-"])
runnable_binding.invoke('Say "Parrot-MAGIC"')  # Should return `Parrot`
```

也可以直接实例化 `RunnableBinding`，不过不推荐这样做：

```python
from langchain_core.runnables import RunnableBinding

runnable_binding = RunnableBinding(
    bound=model,
    kwargs={"stop": ["-"]},  # <-- Note the additional kwargs
)
runnable_binding.invoke('Say "Parrot-MAGIC"')  # Should return `Parrot`
```

## 签名 {#signature}

```python
class RunnableBinding(RunnableBindingBase[Input, Output]):
    ...

def RunnableBinding(self, *, bound: Runnable[Input, Output], kwargs: Mapping[str, Any] | None=None, config: RunnableConfig | None=None, config_factories: list[Callable[[RunnableConfig], RunnableConfig]] | None=None, custom_input_type: type[Input] | BaseModel | None=None, custom_output_type: type[Output] | BaseModel | None=None, **other_kwargs: Any) -> None:
    ...
```

## 继承关系 {#extends}

- `RunnableBindingBase[Input, Output]`

## 方法 {#methods}

- <span id="member-bind-0"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/bind)
- <span id="member-with_config-1"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/with_config)
- <span id="member-with_listeners-2"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/with_listeners)
- <span id="member-with_types-3"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/with_types)
- <span id="member-with_retry-4"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBinding/with_retry)

## 继承的成员 {#inherited-members}

- <span id="inherited-RunnableBindingBase-bound-0"></span>[`bound`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/bound)：此包装器把调用委托给该底层 `Runnable`。
- <span id="inherited-RunnableBindingBase-kwargs-1"></span>[`kwargs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/kwargs)：运行时传给底层 `Runnable` 的关键字参数。
- <span id="inherited-RunnableBindingBase-config-2"></span>[`config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config)：要绑定到底层 `Runnable` 的配置。
- <span id="inherited-RunnableBindingBase-config_factories-3"></span>[`config_factories`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_factories)：要绑定到底层 `Runnable` 的配置工厂。
- <span id="inherited-RunnableBindingBase-custom_input_type-4"></span>[`custom_input_type`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_input_type)：使用自定义类型覆盖底层 `Runnable` 的输入类型。
- <span id="inherited-RunnableBindingBase-custom_output_type-5"></span>[`custom_output_type`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/custom_output_type)：使用自定义类型覆盖底层 `Runnable` 的输出类型。
- <span id="inherited-RunnableBindingBase-model_config-6"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/model_config)
- <span id="inherited-RunnableBindingBase-InputType-7"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/InputType)
- <span id="inherited-RunnableBindingBase-OutputType-8"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/OutputType)
- <span id="inherited-RunnableBindingBase-config_specs-9"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_specs)
- <span id="inherited-RunnableBindingBase-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_name)
- <span id="inherited-RunnableBindingBase-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_input_schema)
- <span id="inherited-RunnableBindingBase-get_output_schema-2"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_output_schema)
- <span id="inherited-RunnableBindingBase-get_graph-3"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_graph)
- <span id="inherited-RunnableBindingBase-is_lc_serializable-4"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="inherited-RunnableBindingBase-get_lc_namespace-5"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_lc_namespace)
- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造函数参数名到密钥标识符的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应纳入序列化关键字参数的属性名称列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-RunnableBindingBase-invoke-6"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/invoke)
- <span id="inherited-RunnableBindingBase-ainvoke-7"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/ainvoke)
- <span id="inherited-RunnableBindingBase-batch-8"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch)
- <span id="inherited-RunnableBindingBase-abatch-9"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch)
- <span id="inherited-RunnableBindingBase-batch_as_completed-10"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch_as_completed)
- <span id="inherited-RunnableBindingBase-abatch_as_completed-11"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch_as_completed)
- <span id="inherited-RunnableBindingBase-stream-12"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream)
- <span id="inherited-RunnableBindingBase-astream-13"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream)
- <span id="inherited-RunnableBindingBase-stream_events-14"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream_events)：合并已绑定的关键字参数，再把 `stream_events` 调用转发给被绑定的组件。
- <span id="inherited-RunnableBindingBase-astream_events-15"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream_events)：合并已绑定的关键字参数，再把 `astream_events` 调用转发给被绑定的组件。
- <span id="inherited-RunnableBindingBase-transform-16"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/transform)
- <span id="inherited-RunnableBindingBase-atransform-17"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/atransform)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为可运行组件设置可在运行时选择的备选项。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回序列化时用于标识此类的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将表示“不支持序列化”的对象序列化。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取用于验证 `Runnable` 输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取用于验证 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：将此 `Runnable` 表示为图并返回。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-9"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-10"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-11"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-invoke-12"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-batch-14"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池执行器并发调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch-16"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并发运行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-stream-18"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现调用 `invoke`。
- <span id="inherited-Runnable-astream-19"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-23"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-24"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-with_alisteners-25"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-map-26"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-27"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-28"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。
