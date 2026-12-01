---
source: https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks
title: ChatFireworks
kind: class
descriptionZh: Fireworks 聊天大语言模型接口。
status: translated
qualifiedName: langchain_fireworks.chat_models.ChatFireworks
version: 1.7.3
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/bc027f2f8527d0bd968585236178172b127acc71/libs/partners/fireworks/langchain_fireworks/chat_models.py#L1000
licenseSource: https://github.com/langchain-ai/langchain/blob/bc027f2f8527d0bd968585236178172b127acc71/libs/partners/fireworks/LICENSE
---

`Fireworks` 聊天大语言模型 API 的接口。

使用前，请将 API 密钥设到环境变量 `FIREWORKS_API_KEY` 中。

可传入 `fireworks.create` 支持的任何参数，包括此类未显式声明的参数。


## 签名 {#signature}



```python
ChatFireworks()
```


## 说明和示例 {#description}


**示例：**


```python
from langchain_fireworks.chat_models import ChatFireworks

model = ChatFireworks(model_name="accounts/fireworks/models/gpt-oss-120b")
```

可以通过 `extra_headers` 传入 Fireworks 请求头。使用提示词缓存时，`x-session-affinity` 会将请求固定到一个副本，使相关调用可以复用同一提示词缓存会话：


```python
model.invoke(
    "Hello",
    extra_headers={"x-session-affinity": "user-42"},
)
```

Fireworks SDK 还接受有类型定义的 `prompt_cache_key` 字段，将其作为普通关键字参数传入即可。SDK 推荐用它代替直接设置 `x-session-affinity` 请求头：


```python
model.invoke("Hello", prompt_cache_key="user-42")
```


## 继承 {#extends}


- `BaseChatModel`


## 属性 {#properties}


- <span id="member-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/lc_secrets)
- <span id="member-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/lc_attributes)
- <span id="member-client-2"></span>[`client: AnyInternal fireworks.Fireworks().chat.completions resource. Constructed with max_retries=0 so retries are owned by _create_retry_decorator (which surfaces each attempt to the LangChain run_manager). Callers reaching for this directly should set their own retry layer.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/client)
- <span id="member-async_client-3"></span>[`async_client: AnyInternal fireworks.AsyncFireworks().chat.completions resource. Constructed with max_retries=0; see client.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/async_client)
- <span id="member-model_name-4"></span>[`model_name: strModel name to use.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/model_name)
- <span id="member-model-5"></span>[`model: strSame as model_name.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/model)
- <span id="member-temperature-6"></span>[`temperature: float | NoneWhat sampling temperature to use.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/temperature)
- <span id="member-stop-7"></span>[`stop: str | list[str] | NoneDefault stop sequences.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/stop)
- <span id="member-model_kwargs-8"></span>[`model_kwargs: dict[str, Any]Holds any model parameters valid for create call not explicitly specified.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/model_kwargs)
- <span id="member-fireworks_api_key-9"></span>[`fireworks_api_key: SecretStrFireworks API key. Automatically read from env variable FIREWORKS_API_KEY if not provided. If LANGSMITH_GATEWAY is enabled and the base URL points at the gateway, LANGSMITH_GATEWAY_API_KEY is used instead.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/fireworks_api_key)
- <span id="member-fireworks_api_base-10"></span>[`fireworks_api_base: str | NoneBase URL path for API requests, leave blank if not using a proxy or service emulator. If LANGSMITH_GATEWAY is set, it is used as a fallback after FIREWORKS_API_BASE.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/fireworks_api_base)
- <span id="member-request_timeout-11"></span>[`request_timeout: float | tuple[float, float] | Any | NoneTimeout for requests to Fireworks completion API. Can be float, httpx.Timeout or None.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/request_timeout)
- <span id="member-streaming-12"></span>[`streaming: boolWhether to stream the results or not.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/streaming)
- <span id="member-stream_usage-13"></span>[`stream_usage: boolWhether to include usage metadata in streaming output. If True, a final empty-content chunk carrying usage_metadata is emitted during the stream. Set to False if the upstream model/proxy rejects stream_options, or pass stream_options explicitly via model_kwargs or a runtime kwarg to override. Behavior changed in langchain-fireworks 1.2.0Streaming now opts into stream_options.include_usage by default, and the final empty-choices chunk is surfaced as an AIMessageChunk with usage_metadata instead of being silently dropped.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/stream_usage)
- <span id="member-n-14"></span>[`n: intNumber of chat completions to generate for each prompt.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/n)
- <span id="member-max_tokens-15"></span>[`max_tokens: int | NoneMaximum tokens to generate; defaults to max_output_tokens in the profile.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/max_tokens)
- <span id="member-max_retries-16"></span>[`max_retries: int | NoneMaximum number of retries after the initial attempt when generating. Retries use exponential backoff and trigger on transient errors: RateLimitError, APIConnectionError (including its APITimeoutError subclass), 5xx responses (including those that surface as httpx.HTTPStatusError rather than typed SDK errors), and underlying transport errors (httpx.TimeoutException, httpx.TransportError). A value of None or 0 disables retries.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/max_retries)
- <span id="member-service_tier-17"></span>[`service_tier: str | NoneService tier for the request. Forwarded as the service_tier field on the Fireworks chat completions request when set. Pass 'priority' to opt into Fireworks' priority tier; leave as None to use the default tier. To use Fireworks' fast mode instead, select a fast-routed model; fast mode is not controlled by this field. See Fireworks' serverless product docs for the current list of fast routers and tiers.`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/service_tier)
- <span id="member-reasoning_effort-18"></span>[`reasoning_effort: str | NoneReasoning effort. Forwarded as the reasoning_effort request field. Supported values vary by model; see the model's profile.reasoning_effort_levels. Can also be passed at call time, e.g. model.invoke(..., reasoning_effort="high").`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/reasoning_effort)
- <span id="member-model_config-19"></span>[`model_config`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/model_config)


## 方法 {#methods}


- <span id="member-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/get_lc_namespace)
- <span id="member-is_lc_serializable-1"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/is_lc_serializable)
- <span id="member-build_extra-2"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/build_extra)
- <span id="member-validate_environment-3"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/validate_environment)
- <span id="member-close-4"></span>[`close()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/close)
- <span id="member-aclose-5"></span>[`aclose()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/aclose)
- <span id="member-bind_tools-6"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/bind_tools)
- <span id="member-with_structured_output-7"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-fireworks/chat_models/ChatFireworks/with_structured_output)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/bc027f2f8527d0bd968585236178172b127acc71/libs/partners/fireworks/langchain_fireworks/chat_models.py#L1000)

## 其他成员

- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)

## 继承的成员 {#inherited-members}

### `BaseChatModel`

- <span id="inherited-BaseChatModel-rate_limiter-0"></span>[`rate_limiter`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/rate_limiter)
- <span id="inherited-BaseChatModel-disable_streaming-1"></span>[`disable_streaming`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/disable_streaming)
- <span id="inherited-BaseChatModel-output_version-2"></span>[`output_version`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/output_version)
- <span id="inherited-BaseChatModel-profile-3"></span>[`profile`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/profile)
- <span id="inherited-BaseChatModel-OutputType-4"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/OutputType)
- <span id="inherited-BaseChatModel-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke)
- <span id="inherited-BaseChatModel-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/ainvoke)
- <span id="inherited-BaseChatModel-stream-2"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream)
- <span id="inherited-BaseChatModel-astream-3"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream)
- <span id="inherited-BaseChatModel-stream_events-4"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream_events)
- <span id="inherited-BaseChatModel-astream_events-5"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream_events)
- <span id="inherited-BaseChatModel-generate-6"></span>[`generate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate)
- <span id="inherited-BaseChatModel-agenerate-7"></span>[`agenerate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate)
- <span id="inherited-BaseChatModel-generate_prompt-8"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate_prompt)
- <span id="inherited-BaseChatModel-agenerate_prompt-9"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate_prompt)
- <span id="inherited-BaseChatModel-dict-10"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/dict)
- <span id="inherited-BaseChatModel-asdict-11"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/asdict)
- <span id="inherited-BaseChatModel-bind-12"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind)

### `BaseLanguageModel`

- <span id="inherited-BaseLanguageModel-cache-0"></span>[`cache`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/cache)
- <span id="inherited-BaseLanguageModel-verbose-1"></span>[`verbose`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/verbose)
- <span id="inherited-BaseLanguageModel-callbacks-2"></span>[`callbacks`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/callbacks)
- <span id="inherited-BaseLanguageModel-tags-3"></span>[`tags`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/tags)
- <span id="inherited-BaseLanguageModel-metadata-4"></span>[`metadata`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/metadata)
- <span id="inherited-BaseLanguageModel-custom_get_token_ids-5"></span>[`custom_get_token_ids`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/custom_get_token_ids)
- <span id="inherited-BaseLanguageModel-InputType-6"></span>[`InputType`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/InputType)
- <span id="inherited-BaseLanguageModel-model_post_init-0"></span>[`model_post_init()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/model_post_init)
- <span id="inherited-BaseLanguageModel-set_verbose-1"></span>[`set_verbose()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/set_verbose)
- <span id="inherited-BaseLanguageModel-generate_prompt-2"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/generate_prompt)
- <span id="inherited-BaseLanguageModel-agenerate_prompt-3"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/agenerate_prompt)
- <span id="inherited-BaseLanguageModel-get_token_ids-4"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_token_ids)
- <span id="inherited-BaseLanguageModel-get_num_tokens-5"></span>[`get_num_tokens()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens)
- <span id="inherited-BaseLanguageModel-get_num_tokens_from_messages-6"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens_from_messages)

### `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

### `Serializable`

- <span id="inherited-Serializable-lc_id-0"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-1"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-2"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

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

- [ChatFireworks integration](https://docs.langchain.com/oss/python/integrations/chat/fireworks)
