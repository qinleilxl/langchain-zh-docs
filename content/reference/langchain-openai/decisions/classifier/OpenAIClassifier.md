---
source: https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier
title: OpenAIClassifier
kind: class
descriptionZh: 通过 OpenAI Decisions，对文本、消息或图像提出带类型的问题。
qualifiedName: langchain_openai.decisions.classifier.OpenAIClassifier
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/decisions/classifier.py#L35
licenseSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE
status: translated
---

通过 OpenAI Decisions，对文本、消息或图像提出带类型的问题。

同一请求可以针对同一份状态提出多类问题：用 `Noul` 判断概率，用 `Choice` 从选项中选择，用 `Score` 评分。响应会保留概率、置信度和 token 用量，供应用决定是直接采取操作、转交处理，还是请求人工审核。

消息会作为 Decisions API 的原生输入项发送，保留工具调用和工具结果各自的角色。其他结构化状态会以 JSON 发送。

此集成尽可能兼容 TypeSafe 的 [`BaseDecisionModel`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel) 接口。如果要直接使用 OpenAI Decisions API 的原生接口，请使用 [`OpenAIDecisions`](https://reference.langchain.com/python/langchain-openai/decisions/base/OpenAIDecisions)。

> **当前不支持的功能与限制**
>
> - `Box` 问题会引发 `ValueError`。
> - 每个 `Choice` 至少需要两个标签。
> - API 的 `predicate` 问题不支持为结果添加说明，因此 `Noul` 的判定标准会以文本形式附加到指令中。
> - API 会分别回答或拒答每个问题。只要有一个问题被拒答，`invoke` 就会引发 `ModelRefusalError`，并丢弃其他答案。
> - 此接口不提供提示词缓存选项、`safety_identifier` 或缓存断点。
> - 只接受文本和图像。图像可使用数据 URL 或公开的 `http(s)` URL；传入文件或音频会引发 `ValueError`。
> - 字典等结构化状态会以 JSON 发送，无法携带媒体。此类状态中的媒体块（包括嵌套消息中的媒体块）会被丢弃，并发出警告。要保留消息中的图像，请直接把消息作为最外层的状态传入。

## 签名 {#signature}

```python
OpenAIClassifier()
```

## 示例：针对同一份状态提出多个问题 {#example}

```python
from langchain_core.decisions import Choice, Noul, Score
from langchain_openai.decisions import OpenAIClassifier

classifier = OpenAIClassifier(model="gpt-6-luna")
response = classifier.invoke(
    {
        "state": "Stripe has failed to connect for three days. Help ASAP.",
        "questions": {
            "department": Choice(
                instructions="Which team should handle this request?",
                criteria={
                    "billing": "Payment or subscription issues.",
                    "technical": "Product bugs or integration failures.",
                },
            ),
            "urgent": Noul(instructions="Is this request urgent?"),
            "frustration": Score(
                instructions="How frustrated does the customer appear?",
                criteria=["Calm.", "Concerned but civil.", "Very angry."],
            ),
        },
    }
)
print(response.choices["department"].choice)
print(response.nouls["urgent"].noul)
print(response.scores["frustration"].score)
```

## 参数 {#parameters}

| 名称 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| <span id="model"></span>`model` | `unknown` | 是 | 用于回答问题的 Decisions 模型。 |
| <span id="api_key"></span>`api_key` | `unknown` | 是 | OpenAI API 密钥。省略时读取 `OPENAI_API_KEY`；如果请求经由 LangSmith 网关发送，则读取网关密钥。 |
| <span id="base_url"></span>`base_url` | `unknown` | 是 | API 请求的基础 URL。省略时依次尝试 `OPENAI_API_BASE`、LangSmith 网关（已设置 `LANGSMITH_GATEWAY` 时）和 `OPENAI_BASE_URL`。 |
| <span id="organization"></span>`organization` | `unknown` | 是 | OpenAI 组织 ID。省略时读取 `OPENAI_ORG_ID`。 |
| <span id="timeout"></span>`timeout` | `unknown` | 是 | 传给 OpenAI 客户端的请求超时时间。 |
| <span id="max_retries"></span>`max_retries` | `unknown` | 是 | 传给 OpenAI 客户端的最大重试次数。 |
| <span id="default_headers"></span>`default_headers` | `unknown` | 是 | 每次请求都发送的请求标头。 |
| <span id="default_query"></span>`default_query` | `unknown` | 是 | 每次请求都发送的查询参数。 |
| <span id="http_client"></span>`http_client` | `unknown` | 是 | 同步调用使用的可选 `httpx.Client`。 |
| <span id="http_async_client"></span>`http_async_client` | `unknown` | 是 | 异步调用使用的可选 `httpx.AsyncClient`。 |

## 基类 {#bases}

- [`BaseDecisionModel`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel)

## 字段与属性 {#properties}

- <span id="member-model-0"></span>[`model`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/model)（`str`）：Decisions 模型的名称，例如 `gpt-6-luna`。
- <span id="member-api_key-1"></span>[`api_key`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/api_key)（`SecretStr | None | Callable[[], str] | Callable[[], Awaitable[str]]`）：用于验证请求的 API 密钥。未提供时自动读取 `OPENAI_API_KEY`。通过 LangSmith 网关发送请求时，优先使用 `LANGSMITH_GATEWAY_API_KEY` 或 `LANGSMITH_API_KEY`。
- <span id="member-base_url-2"></span>[`base_url`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/base_url)（`str | None`）：API 请求的基础 URL。按以下顺序使用第一项已配置的值：显式传入的 `base_url`；LangChain 初始化时读取的 `OPENAI_API_BASE`；设置了 `LANGSMITH_GATEWAY` 时使用的 [LangSmith LLM 网关](https://docs.langchain.com/langsmith/llm-gateway)；底层 OpenAI SDK 读取的 `OPENAI_BASE_URL`。
- <span id="member-openai_organization-3"></span>[`openai_organization`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/openai_organization)（`str | None`）：OpenAI 组织 ID。未提供时自动读取 `OPENAI_ORG_ID`。
- <span id="member-timeout-4"></span>[`timeout`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/timeout)（`float | tuple[float, float] | Any | None`）：请求超时设置，可传入浮点数、`httpx.Timeout` 或 `None`。
- <span id="member-max_retries-5"></span>[`max_retries`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/max_retries)（`int | None`）：最大重试次数。为 `None` 时使用 OpenAI SDK 的默认值。
- <span id="member-default_headers-6"></span>[`default_headers`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/default_headers)（`Mapping[str, str] | None`）：每次请求都发送的请求标头。
- <span id="member-default_query-7"></span>[`default_query`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/default_query)（`Mapping[str, object] | None`）：每次请求都发送的查询参数。
- <span id="member-http_client-8"></span>[`http_client`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/http_client)（`Any | None`）：`invoke` 和 `batch` 使用的可选 `httpx.Client`。已传入的客户端会原样使用，其生命周期由调用方管理。
- <span id="member-http_async_client-9"></span>[`http_async_client`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/http_async_client)（`Any | None`）：`ainvoke` 和 `abatch` 使用的可选 `httpx.AsyncClient`。已传入的客户端会原样使用，其生命周期由调用方管理。
- <span id="member-model_config-10"></span>[`model_config`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/model_config)
- <span id="member-lc_secrets-11"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/lc_secrets)（`dict[str, str]`）

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/is_lc_serializable)
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-openai/decisions/classifier/OpenAIClassifier/get_lc_namespace)

## 继承自 BaseDecisionModel {#inherited-from-BaseDecisionModel}

以下方法继承自 `langchain_core` 的 `BaseDecisionModel`。

- <span id="inherited-BaseDecisionModel-invoke-0"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel/invoke)
- <span id="inherited-BaseDecisionModel-ainvoke-1"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel/ainvoke)

## 继承自 RunnableSerializable {#inherited-from-RunnableSerializable}

以下属性和方法继承自 `langchain_core` 的 `RunnableSerializable`。

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

## 继承自 Serializable {#inherited-from-Serializable}

以下属性和方法继承自 `langchain_core` 的 `Serializable`。

- <span id="inherited-Serializable-lc_attributes-0"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-1"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

## 继承自 Runnable {#inherited-from-Runnable}

以下属性和方法继承自 `langchain_core` 的 `Runnable`。

- <span id="inherited-Runnable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)
- <span id="inherited-Runnable-InputType-1"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`get_name`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-9"></span>[`pipe`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-10"></span>[`pick`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-11"></span>[`assign`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-invoke-12"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)
- <span id="inherited-Runnable-ainvoke-13"></span>[`ainvoke`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/ainvoke)
- <span id="inherited-Runnable-batch-14"></span>[`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-15"></span>[`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-16"></span>[`abatch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-17"></span>[`abatch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-stream-18"></span>[`stream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- <span id="inherited-Runnable-astream-19"></span>[`astream`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- <span id="inherited-Runnable-astream_log-20"></span>[`astream_log`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-21"></span>[`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-22"></span>[`stream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-23"></span>[`transform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-24"></span>[`atransform`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-25"></span>[`bind`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_config-26"></span>[`with_config`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- <span id="inherited-Runnable-with_listeners-27"></span>[`with_listeners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-28"></span>[`with_alisteners`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-29"></span>[`with_types`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-30"></span>[`with_retry`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-31"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-32"></span>[`with_fallbacks`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-33"></span>[`as_tool`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)

## 异常 {#raises}

- `ValueError`：找不到可用的 API 密钥，或者 `invoke` 收到 API 不支持的问题或状态。
- `ModelRefusalError`：`invoke` 收到 API 对任一问题的拒答。
