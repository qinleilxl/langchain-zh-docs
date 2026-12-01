---
source: https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever
title: AmazonKnowledgeBasesRetriever
kind: class
descriptionZh: 从 Amazon Bedrock 知识库检索文档。
status: translated
qualifiedName: langchain_aws.retrievers.bedrock.AmazonKnowledgeBasesRetriever
version: 0.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain-aws/blob/434899a049429abd1b68d6e3efe82f58bc729a4f/libs/aws/langchain_aws/retrievers/bedrock.py#L54
licenseSource: https://github.com/langchain-ai/langchain-aws/blob/434899a049429abd1b68d6e3efe82f58bc729a4f/libs/aws/LICENSE
---

从 `Amazon Bedrock Knowledge Bases` 检索内容。

详情见 [Amazon Bedrock 知识库](https://aws.amazon.com/bedrock/knowledge-bases)。

**参数：**
- `knowledge_base_id`：知识库 ID。
- `region_name`：AWS 区域，例如 `us-west-2`。未指定时，使用环境变量 `AWS_DEFAULT_REGION` 或 `~/.aws/config` 中设置的区域。
- `credentials_profile_name`：`~/.aws/credentials` 或 `~/.aws/config` 中的配置档案名称，其中存放访问密钥或角色信息。未指定时，使用默认凭据档案；如果运行于 EC2 实例上，也可通过 IMDS 获取凭据。
- `client`：Bedrock 智能体运行时的 boto3 客户端。
- `retrieval_config`：可选的检索配置，可传入 Python 对象 `RetrievalConfig` 或字典。
**示例：**

```python
from langchain_community.retrievers import AmazonKnowledgeBasesRetriever

retriever = AmazonKnowledgeBasesRetriever(
    knowledge_base_id="<knowledge-base-id>",
    retrieval_config={
        "vectorSearchConfiguration": {
            "numberOfResults": 4
        }
    },
)
```


## 签名 {#signature}



```python
AmazonKnowledgeBasesRetriever()
```


## 继承 {#extends}


- `BaseRetriever`


## 属性 {#properties}


- <span id="member-knowledge_base_id-0"></span>[`knowledge_base_id: str`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/knowledge_base_id)
- <span id="member-region_name-1"></span>[`region_name: Optional[str]`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/region_name)
- <span id="member-credentials_profile_name-2"></span>[`credentials_profile_name: Optional[str]`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/credentials_profile_name)
- <span id="member-endpoint_url-3"></span>[`endpoint_url: Optional[str]`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/endpoint_url)
- <span id="member-client-4"></span>[`client: Any`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/client)
- <span id="member-retrieval_config-5"></span>[`retrieval_config: Optional[Union[RetrievalConfig, Dict[str, Any]]]`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/retrieval_config)
- <span id="member-min_score_confidence-6"></span>[`min_score_confidence: Annotated[Optional[float], Field(ge=0.0, le=1.0, default=None)]`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/min_score_confidence)


## 方法 {#methods}


- <span id="member-create_client-0"></span>[`create_client()`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever/create_client)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain-aws/blob/434899a049429abd1b68d6e3efe82f58bc729a4f/libs/aws/langchain_aws/retrievers/bedrock.py#L54)

## 其他成员

- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)

## 继承的成员 {#inherited-members}

### `BaseRetriever`

- <span id="inherited-BaseRetriever-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/model_config)
- <span id="inherited-BaseRetriever-tags-1"></span>[`tags`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/tags)
- <span id="inherited-BaseRetriever-metadata-2"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/metadata)
- <span id="inherited-BaseRetriever-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/invoke)
- <span id="inherited-BaseRetriever-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/retrievers/BaseRetriever/ainvoke)

### `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

### `Serializable`

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

### `Runnable`

- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-invoke-12"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)
- <span id="inherited-Runnable-batch-14"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-16"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-stream-18"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- <span id="inherited-Runnable-astream-19"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-23"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-24"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-25"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_config-26"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-29"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-31"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)


## 相关指南 {#related-docs}

- [AWS（Amazon）集成](https://docs.langchain.com/oss/python/integrations/providers/aws)
- [Bedrock (knowledge bases) integration](https://docs.langchain.com/oss/python/integrations/retrievers/bedrock)
