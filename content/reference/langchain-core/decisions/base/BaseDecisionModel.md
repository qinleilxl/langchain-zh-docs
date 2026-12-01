---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel"
title: "BaseDecisionModel"
qualifiedName: "langchain_core.decisions.base.BaseDecisionModel"
descriptionZh: "针对文本、消息或结构化状态回答带类型的问题。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/base.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

针对文本、消息或结构化状态回答带类型的问题。

决策模型针对同一份状态回答一个或多个问题：[`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul) 返回肯定答案的概率，[`Choice`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice) 返回选中的标签，[`Score`](https://reference.langchain.com/python/langchain-core/decisions/types/Score) 返回评分的期望值，[`Box`](https://reference.langchain.com/python/langchain-core/decisions/types/Box) 返回图像中的目标位置。各类答案按其类型保留相应的概率、概率分布或置信度，以便应用自行设定阈值。

子类实现 `_classify` 来调用服务提供方；若要调用原生异步客户端，还可实现 `_aclassify`。基类负责处理回调、追踪元数据和 token 用量报告。

## 示例：实现一个决策模型 {#examples}

```python
from langchain_core.decisions import BaseDecisionModel, ClassifierResponse

class MyDecisionModel(BaseDecisionModel):
    model: str = "my-model"

    @property
    def _provider(self) -> str:
        return "my_provider"

    def _classify(self, state, questions):
        body = my_client.classify(state=state, questions=questions)
        return ClassifierResponse.model_validate(body)
```

## 签名 {#signature}

~~~python
class BaseDecisionModel(
    RunnableSerializable[ClassifierRequest, ClassifierResponse],
    ABC,
):
    model: str
~~~

这是抽象基类，使用时请实例化具体子类。

## 继承关系 {#extends}

- [`RunnableSerializable[ClassifierRequest, ClassifierResponse]`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable)
- `abc.ABC`

## 属性 {#properties}

- <span id="member-model-0"></span>[`model`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel/model)：提供方用来回答问题的模型名称。

## 方法 {#methods}

- <span id="member-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel/invoke)：同步处理一次分类请求。
- <span id="member-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel/ainvoke)：异步处理一次分类请求。

## 继承自 `RunnableSerializable` {#inherited-runnableserializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：Runnable 的名称，用于调试和追踪。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)：Pydantic 模型配置。
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：声明运行时可配置的字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：声明运行时可切换的备选 Runnable。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：构造参数名称到密钥 ID 的映射。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：序列化时应写入关键字参数的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：Pydantic 模型配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断此类能否由 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：获取对象在 LangChain 中的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：获取此类用于序列化的唯一标识符。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：生成表示对象无法序列化的结果。

## 继承自 `Runnable` {#inherited-runnable}

- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：Runnable 的名称，用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：Runnable 的输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：Runnable 的输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：描述 Runnable 输入的 Pydantic 模型。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：描述 Runnable 输出的 Pydantic 模型。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出 Runnable 的可配置字段。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 Runnable 的名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取用于校验输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：获取描述输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取用于校验输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：获取描述输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：获取描述配置的 Pydantic 模型。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：获取描述配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：获取 Runnable 的图表示。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：列出 Runnable 使用的提示词。
- <span id="inherited-Runnable-pipe-9"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将 Runnable 串联起来。
- <span id="inherited-Runnable-pick-10"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：选取字典输出中的指定键。
- <span id="inherited-Runnable-assign-11"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：为字典输出添加字段。
- <span id="inherited-Runnable-batch-12"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认在线程池中并行调用 `invoke`。
- <span id="inherited-Runnable-batch_as_completed-13"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：对多个输入并行调用 `invoke`，按完成顺序产出结果。
- <span id="inherited-Runnable-abatch-14"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认通过 `asyncio.gather` 并行调用 `ainvoke`。
- <span id="inherited-Runnable-abatch_as_completed-15"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：对多个输入并发调用 `ainvoke`，按完成顺序产出结果。
- <span id="inherited-Runnable-stream-16"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：流式输出；默认调用 `invoke`。
- <span id="inherited-Runnable-astream-17"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：异步流式输出；默认调用 `ainvoke`。
- <span id="inherited-Runnable-astream_log-18"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：流式返回回调系统报告的输出和日志。
- <span id="inherited-Runnable-astream_events-19"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：异步生成事件流。
- <span id="inherited-Runnable-stream_events-20"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步生成事件流。
- <span id="inherited-Runnable-transform-21"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：把输入流转换为输出流。
- <span id="inherited-Runnable-atransform-22"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：异步把输入流转换为输出流。
- <span id="inherited-Runnable-bind-23"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：将参数绑定到 Runnable。
- <span id="inherited-Runnable-with_config-24"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：将配置绑定到 Runnable。
- <span id="inherited-Runnable-with_listeners-25"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：绑定 Runnable 生命周期监听器。
- <span id="inherited-Runnable-with_alisteners-26"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-27"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：为 Runnable 指定输入或输出类型。
- <span id="inherited-Runnable-with_retry-28"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：生成遇到异常时可重试的 Runnable。
- <span id="inherited-Runnable-map-29"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：生成可对输入列表逐项应用当前 Runnable 的新 Runnable。
- <span id="inherited-Runnable-with_fallbacks-30"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：为 Runnable 添加备用执行方案。
- <span id="inherited-Runnable-as_tool-31"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：将 Runnable 封装为 `BaseTool`。
