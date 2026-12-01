---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry
title: RunnableRetry
kind: class
descriptionZh: 在可运行组件失败时重试。
qualifiedName: langchain_core.runnables.retry.RunnableRetry
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L50
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在可运行组件失败时重试。

`RunnableRetry` 可给任意继承自 `Runnable` 的对象添加重试逻辑。

这对可能因暂时性错误而失败的网络调用尤其有用。

`RunnableRetry` 以 `RunnableBinding` 的形式实现。最简便的用法是在任意 `Runnable` 上调用 `.with_retry()`。

示例：使用 `RunnableLambda` 抛出异常。

```python
import time

def foo(input) -> None:
    '''Fake function that raises an exception.'''
    raise ValueError(f"Invoking foo failed. At time {time.time()}")

runnable = RunnableLambda(foo)

runnable_with_retries = runnable.with_retry(
    retry_if_exception_type=(ValueError,),  # Retry only on ValueError
    wait_exponential_jitter=True,  # Add jitter to the exponential backoff
    stop_after_attempt=2,  # Try twice
    exponential_jitter_params={"initial": 2},  # if desired, customize backoff
)

# The method invocation above is equivalent to the longer form below:

runnable_with_retries = RunnableRetry(
    bound=runnable,
    retry_exception_types=(ValueError,),
    max_attempt_number=2,
    wait_exponential_jitter=True,
    exponential_jitter_params={"initial": 2},
)
```

这套逻辑可以用于重试任意 `Runnable`，包括由多个组件组成的链。但通常最好把重试范围限制在尽可能小的范围内。例如，链中只有某一个组件容易失败时，只重试该组件即可。

## 签名 {#signature}

```python
class RunnableRetry(RunnableBindingBase[Input, Output]):
    ...

def RunnableRetry(self, *, bound: Runnable[Input, Output], kwargs: Mapping[str, Any] | None=None, config: RunnableConfig | None=None, config_factories: list[Callable[[RunnableConfig], RunnableConfig]] | None=None, custom_input_type: type[Input] | BaseModel | None=None, custom_output_type: type[Output] | BaseModel | None=None, **other_kwargs: Any) -> None:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate

template = PromptTemplate.from_template("tell me a joke about {topic}.")
model = ChatOpenAI(temperature=0.5)

# Good
chain = template | model.with_retry()

# Bad
chain = template | model
retryable_chain = chain.with_retry()
```

## 继承关系 {#extends}

- `RunnableBindingBase[Input, Output]`

## 继承的成员 {#inherited-members}

- <span id="inherited-RunnableBindingBase-bound-0"></span>[`bound`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/bound)：此包装器把调用委托给该底层 `Runnable`。
- <span id="inherited-RunnableBindingBase-kwargs-1"></span>[`kwargs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/kwargs)：运行时传给底层 `Runnable` 的关键字参数。
- <span id="inherited-RunnableBindingBase-config-2"></span>[`config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config)：要绑定到底层 `Runnable` 的配置。
- <span id="inherited-RunnableBindingBase-config_factories-3"></span>[`config_factories`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/config_factories)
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
- <span id="inherited-RunnableBindingBase-get_lc_namespace-5"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-RunnableBindingBase-batch_as_completed-6"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/batch_as_completed)
- <span id="inherited-RunnableBindingBase-abatch_as_completed-7"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/abatch_as_completed)
- <span id="inherited-RunnableBindingBase-stream-8"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream)
- <span id="inherited-RunnableBindingBase-astream-9"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream)
- <span id="inherited-RunnableBindingBase-stream_events-10"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/stream_events)：合并已绑定的关键字参数，再把 `stream_events` 调用转发给被绑定的组件。
- <span id="inherited-RunnableBindingBase-astream_events-11"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream_events)：合并已绑定的关键字参数，再把 `astream_events` 调用转发给被绑定的组件。
- <span id="inherited-RunnableBindingBase-transform-12"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/transform)
- <span id="inherited-RunnableBindingBase-atransform-13"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/atransform)
- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：在运行时配置 `Runnable` 的指定字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为可运行组件设置可在运行时选择的备选项。
- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造函数参数名到密钥标识符的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应纳入序列化关键字参数的属性名称列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：检查此类是否可以序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回序列化时用于标识此类的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将表示“不支持序列化”的对象序列化。
- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 所接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 `Runnable` 的名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取用于验证 `Runnable` 输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取用于验证 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：此 `Runnable` 所接受的配置类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：将此 `Runnable` 表示为图并返回。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-9"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-10"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-11"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-batch_as_completed-12"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch_as_completed-13"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-stream-14"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现调用 `invoke`。
- <span id="inherited-Runnable-astream-15"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-16"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-17"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-18"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-19"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-20"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-bind-21"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-22"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-23"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-24"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-25"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-26"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-27"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-28"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-29"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-retry_exception_types-0"></span>[`retry_exception_types`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/retry_exception_types)：要重试的异常类型，也可以提供一个根据异常决定是否重试的可调用对象。默认对所有异常进行重试。
- <span id="member-wait_exponential_jitter-1"></span>[`wait_exponential_jitter`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/wait_exponential_jitter)：是否在指数退避的等待时间中加入随机抖动。
- <span id="member-exponential_jitter_params-2"></span>[`exponential_jitter_params`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/exponential_jitter_params)：传给 `tenacity.wait_exponential_jitter` 的参数：`initial`、`max`、`exp_base` 和 `jitter`，类型均为 `float`。
- <span id="member-max_attempt_number-3"></span>[`max_attempt_number`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/max_attempt_number)：调用 `Runnable` 时允许尝试的最大次数。

## 方法 {#methods}

- <span id="member-invoke-0"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/invoke)
- <span id="member-ainvoke-1"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/ainvoke)
- <span id="member-batch-2"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/batch)
- <span id="member-abatch-3"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/abatch)
