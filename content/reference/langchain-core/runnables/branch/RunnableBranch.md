---
source: https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch
title: RunnableBranch
kind: class
descriptionZh: 根据条件选择要执行的分支的 `Runnable`。
qualifiedName: langchain_core.runnables.branch.RunnableBranch
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/branch.py#L43
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据条件选择要执行的分支的 `Runnable`。

使用一组 `(condition, Runnable)` 配对及一个默认分支来初始化此 `Runnable`。

收到输入后，依次检查条件。第一个求值为 `True` 的条件决定运行哪个分支，该分支的 `Runnable` 会收到原始输入。

如果没有条件求值为 `True`，则对该输入运行默认分支。

## 签名 {#signature}

```python
class RunnableBranch(RunnableSerializable[Input, Output]):
    ...

def RunnableBranch(self, *branches: tuple[Runnable[Input, bool] | Callable[[Input], bool] | Callable[[Input], Awaitable[bool]], RunnableLike[Input, Output]] | RunnableLike[Input, Output]) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="branches"></span>`*branches` | `tuple[Runnable[Input, bool] \| Callable[[Input], bool] \| Callable[[Input], Awaitable[bool]], RunnableLike[Input, Output]] \| RunnableLike[Input, Output]` | 否 | 一组 `(condition, Runnable)` 配对，末尾应提供一个在没有条件匹配时执行的默认 `Runnable`。 |

## 继承关系 {#extends}

- `RunnableSerializable[Input, Output]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self, *branches: tuple[Runnable[Input, bool] | Callable[[Input], bool] | Callable[[Input], Awaitable[bool]], RunnableLike[Input, Output]] | RunnableLike[Input, Output]) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `branches` | `tuple[Runnable[Input, bool] \| Callable[[Input], bool] \| Callable[[Input], Awaitable[bool]], RunnableLike[Input, Output]] \| RunnableLike[Input, Output]` |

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
- <span id="inherited-Runnable-get_input_jsonschema-1"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取表示 `Runnable` 输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-2"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取用于验证 `Runnable` 输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-3"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取表示 `Runnable` 输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-4"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_config_jsonschema-5"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取表示此 `Runnable` 配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-6"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：将此 `Runnable` 表示为图并返回。
- <span id="inherited-Runnable-get_prompts-7"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：返回此 `Runnable` 使用的提示模板列表。
- <span id="inherited-Runnable-pipe-8"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将多个 `Runnable` 串联起来。
- <span id="inherited-Runnable-pick-9"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从此 `Runnable` 输出的 `dict` 中选取键。
- <span id="inherited-Runnable-assign-10"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为此 `Runnable` 输出的 `dict` 添加字段。
- <span id="inherited-Runnable-batch-11"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池执行器并发调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-12"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch-13"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并发运行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-14"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-15"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-16"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-17"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-18"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-19"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-bind-20"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_config-21"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 `Runnable`，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_listeners-22"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_alisteners-23"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-24"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-25"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-26"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-27"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-28"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 属性 {#properties}

- <span id="member-branches-0"></span>[`branches`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/branches)：保存条件和对应执行组件的 `(condition, Runnable)` 配对列表。
- <span id="member-default-1"></span>[`default`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/default)：没有条件匹配时执行的 `Runnable`。
- <span id="member-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/model_config)
- <span id="member-config_specs-3"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/config_specs)

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="member-get_input_schema-2"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/get_input_schema)
- <span id="member-invoke-3"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/invoke)：先计算条件，再把运行交给选中的分支或默认分支。
- <span id="member-ainvoke-4"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/ainvoke)
- <span id="member-stream-5"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/stream)：先计算条件，再把运行交给选中的分支或默认分支。
- <span id="member-astream-6"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/branch/RunnableBranch/astream)：先计算条件，再把运行交给选中的分支或默认分支。
