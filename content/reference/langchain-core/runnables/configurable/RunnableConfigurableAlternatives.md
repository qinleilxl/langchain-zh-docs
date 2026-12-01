---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives
title: RunnableConfigurableAlternatives
kind: class
descriptionZh: 可以在运行时改变配置的可运行组件。
qualifiedName: langchain_core.runnables.configurable.RunnableConfigurableAlternatives
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L473
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可以在运行时改变配置的可运行组件。

可以通过 `Runnable` 的 `configurable_alternatives` 创建 `RunnableConfigurableAlternatives`，也可以直接实例化它。

以下示例用多种提示模板来演示 `RunnableConfigurableAlternatives` 的用法：

```python
from langchain_core.runnables import ConfigurableField
from langchain_openai import ChatOpenAI

# This creates a RunnableConfigurableAlternatives for Prompt Runnable
# with two alternatives.
prompt = PromptTemplate.from_template(
    "Tell me a joke about {topic}"
).configurable_alternatives(
    ConfigurableField(id="prompt"),
    default_key="joke",
    poem=PromptTemplate.from_template("Write a short poem about {topic}"),
)

# When invoking the created RunnableSequence, you can pass in the
# value for your ConfigurableField's id which in this case will either be
# `joke` or `poem`.
chain = prompt | ChatOpenAI(model="gpt-5.4-mini")

# The `with_config` method brings in the desired Prompt Runnable in your
# Runnable Sequence.
chain.with_config(configurable={"prompt": "poem"}).invoke({"topic": "bears"})
```

也可以直接实例化 `RunnableConfigurableAlternatives`，然后以同样的方式在 LCEL 中使用：

```python
from langchain_core.runnables import ConfigurableField
from langchain_core.runnables.configurable import (
    RunnableConfigurableAlternatives,
)
from langchain_openai import ChatOpenAI

prompt = RunnableConfigurableAlternatives(
    which=ConfigurableField(id="prompt"),
    default=PromptTemplate.from_template("Tell me a joke about {topic}"),
    default_key="joke",
    prefix_keys=False,
    alternatives={
        "poem": PromptTemplate.from_template("Write a short poem about {topic}")
    },
)
chain = prompt | ChatOpenAI(model="gpt-5.4-mini")
chain.with_config(configurable={"prompt": "poem"}).invoke({"topic": "bears"})
```

## 签名 {#signature}

```python
class RunnableConfigurableAlternatives(DynamicRunnable[Input, Output]):
    ...

def RunnableConfigurableAlternatives(self, *args: Any, **kwargs: Any) -> None:
    ...
```

## 继承关系 {#extends}

- `DynamicRunnable[Input, Output]`

## 属性 {#properties}

- <span id="member-which-0"></span>[`which`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/which)
- <span id="member-alternatives-1"></span>[`alternatives`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/alternatives)
- <span id="member-default_key-2"></span>[`default_key`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/default_key)
- <span id="member-prefix_keys-3"></span>[`prefix_keys`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/prefix_keys)
- <span id="member-config_specs-4"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/config_specs)

## 方法 {#methods}

- <span id="member-configurable_fields-0"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/configurable/RunnableConfigurableAlternatives/configurable_fields)

## 继承的成员 {#inherited-members}

- <span id="inherited-DynamicRunnable-default-0"></span>[`default`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/default)：未另作选择时使用的默认 `Runnable`。
- <span id="inherited-DynamicRunnable-config-1"></span>[`config`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/config)：要使用的运行配置。
- <span id="inherited-DynamicRunnable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/model_config)
- <span id="inherited-DynamicRunnable-InputType-3"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/InputType)
- <span id="inherited-DynamicRunnable-OutputType-4"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/OutputType)
- <span id="inherited-DynamicRunnable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="inherited-DynamicRunnable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-DynamicRunnable-get_input_schema-2"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_input_schema)
- <span id="inherited-DynamicRunnable-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_output_schema)
- <span id="inherited-DynamicRunnable-get_graph-4"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/get_graph)
- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_alternatives-1"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)
- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造函数参数名到密钥标识符的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应纳入序列化关键字参数的属性名称列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-DynamicRunnable-with_config-5"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/with_config)
- <span id="inherited-DynamicRunnable-prepare-6"></span>[`prepare`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/prepare)：为调用准备 `Runnable`。
- <span id="inherited-DynamicRunnable-invoke-7"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/invoke)
- <span id="inherited-DynamicRunnable-ainvoke-8"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/ainvoke)
- <span id="inherited-DynamicRunnable-batch-9"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/batch)
- <span id="inherited-DynamicRunnable-abatch-10"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/abatch)
- <span id="inherited-DynamicRunnable-stream-11"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/stream)
- <span id="inherited-DynamicRunnable-astream-12"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/astream)
- <span id="inherited-DynamicRunnable-transform-13"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/transform)
- <span id="inherited-DynamicRunnable-atransform-14"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/atransform)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回序列化时用于标识此类的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将表示“不支持序列化”的对象序列化。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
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
- <span id="inherited-Runnable-bind-25"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-26"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-29"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-31"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。
