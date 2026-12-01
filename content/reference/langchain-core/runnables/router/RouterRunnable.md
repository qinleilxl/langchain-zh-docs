---
source: https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable
title: RouterRunnable
kind: class
descriptionZh: 根据 `Input['key']` 在多个可运行组件之间选择目标的 `Runnable`。
qualifiedName: langchain_core.runnables.router.RouterRunnable
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/router.py#L46
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据 `Input['key']` 在多个可运行组件之间选择目标的 `Runnable`。

返回选中的 `Runnable` 的输出。

## 签名 {#signature}

```python
class RouterRunnable(RunnableSerializable[RouterInput, Output]):
    ...

def RouterRunnable(self, runnables: Mapping[str, Runnable[Any, Output] | Callable[[Any], Output]]) -> None:
    ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.runnables.router import RouterRunnable
from langchain_core.runnables import RunnableLambda

add = RunnableLambda(func=lambda x: x + 1)
square = RunnableLambda(func=lambda x: x**2)

router = RouterRunnable(runnables={"add": add, "square": square})
router.invoke({"key": "square", "input": 3})
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="runnables"></span>`runnables` | `Mapping[str, Runnable[Any, Output] \| Callable[[Any], Output]]` | 是 | 从键映射到 `Runnable` 对象的映射。 |

## 继承关系 {#extends}

- `RunnableSerializable[RouterInput, Output]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, runnables: Mapping[str, Runnable[Any, Output] | Callable[[Any], Output]]) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `runnables` | `Mapping[str, Runnable[Any, Output] \| Callable[[Any], Output]]` |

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
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：此 `Runnable` 所接受的输入类型，以 Pydantic 模型表示。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出模式。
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
- <span id="inherited-Runnable-astream_log-14"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-15"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-16"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-17"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-18"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-bind-19"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-20"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-21"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-22"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-23"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-24"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-25"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-26"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-27"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-runnables-0"></span>[`runnables`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/runnables)
- <span id="member-config_specs-1"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/config_specs)
- <span id="member-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/model_config)

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="member-invoke-2"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/invoke)
- <span id="member-ainvoke-3"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/ainvoke)
- <span id="member-batch-4"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/batch)
- <span id="member-abatch-5"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/abatch)
- <span id="member-stream-6"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/stream)
- <span id="member-astream-7"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterRunnable/astream)
