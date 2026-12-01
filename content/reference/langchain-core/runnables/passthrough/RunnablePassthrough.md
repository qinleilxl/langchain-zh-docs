---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough
title: RunnablePassthrough
kind: class
descriptionZh: 原样传递输入，或在字典输出中补充字段的可运行组件。
qualifiedName: langchain_core.runnables.passthrough.RunnablePassthrough
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L74
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

原样传递输入，或在字典输出中补充字段的可运行组件。

此 `Runnable` 与恒等函数基本相同。输入为字典时，可以将它配置为给输出添加字段。

下面几条简单的链展示此 `Runnable` 的用法。这里用简单的 lambda 函数，便于运行和修改示例。

## 签名 {#signature}

```python
class RunnablePassthrough(RunnableSerializable[Other, Other]):
    ...

def RunnablePassthrough(self, func: Callable[[Other], None] | Callable[[Other, RunnableConfig], None] | Callable[[Other], Awaitable[None]] | Callable[[Other, RunnableConfig], Awaitable[None]] | None=None, afunc: Callable[[Other], Awaitable[None]] | Callable[[Other, RunnableConfig], Awaitable[None]] | None=None, *, input_type: type[Other] | None=None, **kwargs: Any) -> None:
    ...
```

## 说明 {#description}

有时需要保留输入，同时给输出添加几个键。此时可以使用 `assign` 方法：

```python
from langchain_core.runnables import RunnablePassthrough

def fake_llm(prompt: str) -> str:  # Fake LLM for the example
    return "completion"

runnable = {
    "llm1": fake_llm,
    "llm2": fake_llm,
} | RunnablePassthrough.assign(
    total_chars=lambda inputs: len(inputs["llm1"] + inputs["llm2"])
)

runnable.invoke("hello")
# {'llm1': 'completion', 'llm2': 'completion', 'total_chars': 20}
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `Callable[[Other], None] \| Callable[[Other, RunnableConfig], None] \| Callable[[Other], Awaitable[None]] \| Callable[[Other, RunnableConfig], Awaitable[None]] \| None` | 否 | 接收输入并执行的函数。 默认值：`None`。 |
| <span id="afunc"></span>`afunc` | `Callable[[Other], Awaitable[None]] \| Callable[[Other, RunnableConfig], Awaitable[None]] \| None` | 否 | 接收输入并异步执行的函数。 默认值：`None`。 |
| <span id="input_type"></span>`input_type` | `type[Other] \| None` | 否 | 输入的类型。 默认值：`None`。 |

## 继承关系 {#extends}

- `RunnableSerializable[Other, Other]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, func: Callable[[Other], None] | Callable[[Other, RunnableConfig], None] | Callable[[Other], Awaitable[None]] | Callable[[Other, RunnableConfig], Awaitable[None]] | None=None, afunc: Callable[[Other], Awaitable[None]] | Callable[[Other, RunnableConfig], Awaitable[None]] | None=None, *, input_type: type[Other] | None=None, **kwargs: Any) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `func` | `Callable[[Other], None] \| Callable[[Other, RunnableConfig], None] \| Callable[[Other], Awaitable[None]] \| Callable[[Other, RunnableConfig], Awaitable[None]] \| None` |
| `afunc` | `Callable[[Other], Awaitable[None]] \| Callable[[Other, RunnableConfig], Awaitable[None]] \| None` |
| `input_type` | `type[Other] \| None` |
| `kwargs` | `Any` |

## 继承的成员 {#inherited-members}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：`Runnable` 的名称。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将 `Runnable` 序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：为可运行组件设置可在运行时选择的备选项。
- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造函数参数名到密钥标识符的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：应纳入序列化关键字参数的属性名称列表。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回序列化时用于标识此类的唯一标识符。
- <span id="inherited-Serializable-to_json-1"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将此对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：将表示“不支持序列化”的对象序列化。
- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：`Runnable` 的名称，用于调试和追踪。
- <span id="inherited-Runnable-input_schema-1"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 所接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-2"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
- <span id="inherited-Runnable-config_specs-3"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出此 `Runnable` 的可配置字段。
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
- <span id="inherited-Runnable-batch-11"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池执行器并发调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-12"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch-13"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并发运行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-14"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-15"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-16"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-17"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-bind-18"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-19"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-20"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-21"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-22"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-23"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-24"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-25"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-26"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-input_type-0"></span>[`input_type`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/input_type)
- <span id="member-func-1"></span>[`func`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/func)
- <span id="member-afunc-2"></span>[`afunc`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/afunc)
- <span id="member-InputType-3"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/InputType)
- <span id="member-OutputType-4"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/OutputType)

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="member-assign-2"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/assign)：合并字典输入与映射参数生成的输出。
- <span id="member-invoke-3"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/invoke)
- <span id="member-ainvoke-4"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/ainvoke)
- <span id="member-transform-5"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/transform)
- <span id="member-atransform-6"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/atransform)
- <span id="member-stream-7"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/stream)
- <span id="member-astream-8"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnablePassthrough/astream)
