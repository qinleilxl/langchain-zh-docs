---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach
title: RunnableEach
kind: class
descriptionZh: 对一组输入逐项应用所绑定组件的 `RunnableEach` 类。
qualifiedName: langchain_core.runnables.base.RunnableEach
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5721
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对一组输入逐项应用所绑定组件的 `RunnableEach` 类。

对输入序列的每个元素调用另一 `Runnable` 的可运行组件。

可以把多个输入一次交给已绑定的 `Runnable` 运行。

`RunnableEach` 简化了多输入执行。下面的示例把三项输入交给同一个 `Runnable` 运行：

```python
from langchain_core.runnables.base import RunnableEach
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
prompt = ChatPromptTemplate.from_template("Tell me a short joke about
{topic}")
model = ChatOpenAI()
output_parser = StrOutputParser()
runnable = prompt | model | output_parser
runnable_each = RunnableEach(bound=runnable)
output = runnable_each.invoke([{'topic':'Computer Science'},
                            {'topic':'Art'},
                            {'topic':'Biology'}])
print(output)  # noqa: T201

```

## 签名 {#signature}

```python
class RunnableEach(RunnableEachBase[Input, Output]):
    ...

def RunnableEach(self, *args: Any, **kwargs: Any) -> None:
    ...
```

## 继承关系 {#extends}

- `RunnableEachBase[Input, Output]`

## 继承的成员 {#inherited-members}

- <span id="inherited-RunnableEachBase-bound-0"></span>[`bound`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/bound)
- <span id="inherited-RunnableEachBase-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/model_config)
- <span id="inherited-RunnableEachBase-InputType-2"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/InputType)
- <span id="inherited-RunnableEachBase-OutputType-3"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/OutputType)
- <span id="inherited-RunnableEachBase-config_specs-4"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/config_specs)
- <span id="inherited-RunnableEachBase-get_input_schema-0"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/get_input_schema)
- <span id="inherited-RunnableEachBase-get_output_schema-1"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/get_output_schema)
- <span id="inherited-RunnableEachBase-get_graph-2"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/get_graph)
- <span id="inherited-RunnableEachBase-is_lc_serializable-3"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/is_lc_serializable)：此类可以序列化，因此返回 `True`。
- <span id="inherited-RunnableEachBase-get_lc_namespace-4"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/get_lc_namespace)：获取 LangChain 对象的命名空间。
- <span id="inherited-RunnableEachBase-invoke-5"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/invoke)
- <span id="inherited-RunnableEachBase-ainvoke-6"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/ainvoke)
- <span id="inherited-RunnableEachBase-astream_events-7"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/astream_events)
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
- <span id="inherited-Runnable-get_input_schema-0"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取用于验证 `Runnable` 输入的 Pydantic 模型。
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
- <span id="inherited-Runnable-invoke-11"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-ainvoke-12"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：将单个输入转换为输出。
- <span id="inherited-Runnable-batch-13"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池执行器并发调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-14"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对一组输入并发调用 `invoke`。
- <span id="inherited-Runnable-abatch-15"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并发运行 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-16"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对一组输入并发调用 `ainvoke`。
- <span id="inherited-Runnable-stream-17"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：`stream` 的默认实现调用 `invoke`。
- <span id="inherited-Runnable-astream-18"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：`astream` 的默认实现调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-19"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式生成回调系统记录的 `Runnable` 全部输出。
- <span id="inherited-Runnable-astream_events-20"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：生成事件流。
- <span id="inherited-Runnable-stream_events-21"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-22"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换成输出流。
- <span id="inherited-Runnable-atransform-23"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：将输入流转换成输出流。
- <span id="inherited-Runnable-with_types-24"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 `Runnable` 绑定输入和输出类型，并返回新的 `Runnable`。
- <span id="inherited-Runnable-with_retry-25"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：创建一个新的 `Runnable`，在原 `Runnable` 抛出异常时重试。
- <span id="inherited-Runnable-map-26"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：返回一个新的 `Runnable`，将输入列表映射为输出列表。
- <span id="inherited-Runnable-with_fallbacks-27"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：向 `Runnable` 添加后备组件，并返回新的 `Runnable`。
- <span id="inherited-Runnable-as_tool-28"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：从 `Runnable` 创建 `BaseTool`。

## 方法 {#methods}

- <span id="member-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach/get_name)
- <span id="member-bind-1"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach/bind)
- <span id="member-with_config-2"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach/with_config)
- <span id="member-with_listeners-3"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach/with_listeners)：为 `Runnable` 绑定生命周期监听器，并返回新的 `Runnable`。
- <span id="member-with_alisteners-4"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEach/with_alisteners)：为 `Runnable` 绑定异步生命周期监听器。
