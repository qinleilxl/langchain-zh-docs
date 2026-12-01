---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex"
title: "InMemoryDocumentIndex"
qualifiedName: "langchain_core.indexing.in_memory.InMemoryDocumentIndex"
descriptionZh: "在内存中存储并按查询文本的出现次数检索文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/in_memory.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在内存中存储并按查询文本的出现次数检索文档。

在字典中按 ID 存储文档。搜索时统计查询文本在每篇文档的 `page_content` 中出现的次数，按次数从高到低返回最多 `top_k` 篇文档的副本。此实现不会筛掉匹配次数为零的文档。

> **测试版：** 自 0.2.29 起提供，其底层接口可能变更。

## 签名 {#signature}

~~~python
InMemoryDocumentIndex(
    *args: Any,
    name: str | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    store: dict[str, Document] = <factory>,
    top_k: int = 4,
)
~~~

签名中的 `*args` 来自父类构造方法。实际初始化时，Pydantic 模型字段须以关键字参数传入。

## 参数 {#parameters}

- <span id="name"></span>`name`：Runnable 的可选名称。
- <span id="tags"></span>`tags`：检索器的可选标签。
- <span id="metadata"></span>`metadata`：与检索器关联的可选元数据。
- <span id="store"></span>`store`：初始文档字典，默认为新建的空字典。
- <span id="top_k"></span>`top_k`：一次查询最多返回的文档数量，默认为 4。

## 继承关系 {#extends}

- [`DocumentIndex`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex)

## 属性 {#properties}

- <span id="member-store-0"></span>[`store`](https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/store)：按 ID 存放文档的字典。
- <span id="member-top_k-1"></span>[`top_k`](https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/top_k)：一次查询最多返回的文档数量。

## 方法 {#methods}

- <span id="member-upsert-0"></span>[`upsert()`](https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/upsert)：向索引新增或更新文档。
- <span id="member-delete-1"></span>[`delete()`](https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/delete)：在当前索引中按 ID 删除文档。
- <span id="member-get-2"></span>[`get()`](https://reference.langchain.com/python/langchain-core/indexing/in_memory/InMemoryDocumentIndex/get)：按 ID 获取文档。

## 继承自 `DocumentIndex` {#inherited-documentindex}

- <span id="inherited-DocumentIndex-aupsert-0"></span>[`aupsert`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex/aupsert)：异步向索引新增或更新文档。
- <span id="inherited-DocumentIndex-adelete-1"></span>[`adelete`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex/adelete)：异步按 ID 或其他条件删除文档。
- <span id="inherited-DocumentIndex-aget-2"></span>[`aget`](https://reference.langchain.com/python/langchain-core/indexing/base/DocumentIndex/aget)：异步按 ID 获取文档。

## 继承自 `BaseRetriever` {#inherited-baseretriever}

- <span id="inherited-BaseRetriever-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/model_config)：Pydantic 模型配置。
- <span id="inherited-BaseRetriever-tags-1"></span>[`tags`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/tags)：检索器的可选标签。
- <span id="inherited-BaseRetriever-metadata-2"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/metadata)：与检索器关联的可选元数据。
- <span id="inherited-BaseRetriever-invoke-0"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/invoke)：处理一次输入；用于检索时返回相关文档。
- <span id="inherited-BaseRetriever-ainvoke-1"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/ainvoke)：异步处理一次输入；用于检索时返回相关文档。

## 继承自 `RunnableSerializable` {#inherited-runnableserializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)：Runnable 的可选名称，可用于调试和追踪。
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)：Pydantic 模型配置。
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)：将对象序列化为 JSON 表示。
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)：指定可以在运行时配置的字段。
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)：指定可以在运行时选用的 Runnable 实现。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造参数名映射到密钥 ID。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：列出序列化时应包含的属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：Pydantic 模型配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回 LangChain 对象的命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回此类的序列化标识。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象序列化为 JSON 表示。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示尚未实现序列化的对象。

## 继承自 `Runnable` {#inherited-runnable}

- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)：Runnable 的可选名称，可用于调试和追踪。
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)：输入类型。
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)：输出类型。
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)：用 Pydantic 模型描述接受的输入。
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)：输出结构。
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)：列出可配置字段的规范。
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)：获取 Runnable 名称。
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)：获取用于验证输入的 Pydantic 模型。
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)：生成描述输入的 JSON Schema。
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)：获取用于验证输出的 Pydantic 模型。
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)：生成描述输出的 JSON Schema。
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)：获取描述配置的 Pydantic 模型。
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)：生成描述配置的 JSON Schema。
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)：返回 Runnable 的图表示。
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)：列出 Runnable 使用的提示词。
- <span id="inherited-Runnable-pipe-9"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)：将 Runnable 串联起来。
- <span id="inherited-Runnable-pick-10"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)：从字典输出中选取指定键。
- <span id="inherited-Runnable-assign-11"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)：向字典输出添加字段。
- <span id="inherited-Runnable-invoke-12"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)：处理一次输入；用于检索时返回相关文档。
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)：异步处理一次输入；用于检索时返回相关文档。
- <span id="inherited-Runnable-batch-14"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)：默认使用线程池并行处理多个输入。
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)：并行处理输入，按完成顺序产出结果。
- <span id="inherited-Runnable-abatch-16"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)：默认使用 `asyncio.gather()` 并行处理输入。
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)：异步处理多个输入，按完成顺序产出结果。
- <span id="inherited-Runnable-stream-18"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)：流式返回输出，默认调用 `invoke()`。
- <span id="inherited-Runnable-astream-19"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)：异步流式返回输出，默认调用 `ainvoke()`。
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)：异步流式返回回调系统报告的输出日志。
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)：异步产生运行事件流。
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)：同步产生运行事件流。
- <span id="inherited-Runnable-transform-23"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)：将输入流转换为输出流。
- <span id="inherited-Runnable-atransform-24"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)：异步将输入流转换为输出流。
- <span id="inherited-Runnable-bind-25"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)：为 Runnable 绑定参数并返回新对象。
- <span id="inherited-Runnable-with_config-26"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)：为 Runnable 绑定配置。
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)：绑定生命周期监听器。
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)：绑定异步生命周期监听器。
- <span id="inherited-Runnable-with_types-29"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)：绑定输入和输出类型。
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)：在原 Runnable 抛出异常时重试。
- <span id="inherited-Runnable-map-31"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)：对输入列表中的每一项调用原 Runnable。
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)：为 Runnable 添加备用实现。
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)：将 Runnable 转换成 `BaseTool`。
