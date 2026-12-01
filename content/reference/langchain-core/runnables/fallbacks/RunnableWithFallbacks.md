---
source: https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks
title: RunnableWithFallbacks
kind: class
descriptionZh: 可在运行失败时尝试其他 `Runnable` 的可运行组件。
qualifiedName: langchain_core.runnables.fallbacks.RunnableWithFallbacks
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/fallbacks.py#L37
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可在运行失败时尝试其他 `Runnable` 的可运行组件。

外部 API（例如语言模型 API）有时会变慢，甚至停机。

可以准备一个后备 `Runnable` 来替代原组件，例如切换到另一家语言模型提供商。

后备策略可以应用于单个 `Runnable`，也可以应用于一整条由多个 `Runnable` 构成的链。按顺序尝试各后备项，直至有一个成功或全部失败。

可以直接实例化 `RunnableWithFallbacks`，但通常在 `Runnable` 上调用 `with_fallbacks` 更方便。

## 签名 {#signature}

```python
class RunnableWithFallbacks(RunnableSerializable[Input, Output]):
    ...

def RunnableWithFallbacks(self, *args: Any, **kwargs: Any) -> None:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_anthropic import ChatAnthropic
from langchain_openai import ChatOpenAI

model = ChatAnthropic(model="claude-sonnet-5").with_fallbacks(
    [ChatOpenAI(model="gpt-5.4-mini")]
)
# Will usually use ChatAnthropic, but fallback to ChatOpenAI
# if ChatAnthropic fails.
model.invoke("hello")

# And you can also use fallbacks at the level of a chain.
# Here if both LLM providers fail, we'll fallback to a good hardcoded
# response.

from langchain_core.prompts import PromptTemplate
from langchain_core.output_parser import StrOutputParser
from langchain_core.runnables import RunnableLambda

def when_all_is_lost(inputs):
    return (
        "Looks like our LLM providers are down. "
        "Here's a nice 🦜️ emoji for you instead."
    )

chain_with_fallback = (
    PromptTemplate.from_template("Tell me a joke about {topic}")
    | model
    | StrOutputParser()
).with_fallbacks([RunnableLambda(when_all_is_lost)])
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
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_jsonschema-2"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-3"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-4"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-5"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：将此 `Runnable` 表示为图并返回。
- <span id="inherited-Runnable-get_prompts-6"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-7"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-8"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-9"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-batch_as_completed-10"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch_as_completed-11"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-12"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-13"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-14"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-15"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-16"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-bind-17"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-18"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-19"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-20"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-21"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-22"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-23"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-24"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-25"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-runnable-0"></span>[`runnable`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/runnable)：执行时会首先尝试的 `Runnable`。
- <span id="member-fallbacks-1"></span>[`fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/fallbacks)：要按顺序尝试的后备组件。
- <span id="member-exceptions_to_handle-2"></span>[`exceptions_to_handle`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/exceptions_to_handle)：遇到这些类型的异常才尝试后备组件。
- <span id="member-exception_key-3"></span>[`exception_key`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/exception_key)：若此处提供字符串，则以该字符串为键，把已处理的异常加入传给后备组件的输入。
- <span id="member-model_config-4"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/model_config)
- <span id="member-InputType-5"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/InputType)
- <span id="member-OutputType-6"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/OutputType)
- <span id="member-config_specs-7"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/config_specs)
- <span id="member-runnables-8"></span>[`runnables`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/runnables)：依次遍历原 `Runnable` 及其各后备组件的迭代器。

## 方法 {#methods}

- <span id="member-get_input_schema-0"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/get_input_schema)
- <span id="member-get_output_schema-1"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/get_output_schema)
- <span id="member-is_lc_serializable-2"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-3"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="member-invoke-4"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/invoke)
- <span id="member-ainvoke-5"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/ainvoke)
- <span id="member-batch-6"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/batch)
- <span id="member-abatch-7"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/abatch)
- <span id="member-stream-8"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/stream)
- <span id="member-astream-9"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/fallbacks/RunnableWithFallbacks/astream)
