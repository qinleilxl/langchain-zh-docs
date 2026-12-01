---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI"
title: "BaseChatOpenAI"
kind: "class"
descriptionZh: "封装 OpenAI 对话式大语言模型的基类。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L787"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

封装 OpenAI 对话式大语言模型的基类。

此基类仅适配[官方 OpenAI API 规范](https://github.com/openai/openai-openapi)。它不会提取第三方提供方添加的非标准响应字段，例如 `reasoning_content`。如需完整支持，请使用相应提供方的子类。


## 签名 {#signature}


~~~python
BaseChatOpenAI()
~~~


## 继承 {#extends}

- `BaseChatModel`

## 属性 {#properties}

- <span id="member-client-0"></span>[`client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/client)
- <span id="member-async_client-1"></span>[`async_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/async_client)
- <span id="member-root_client-2"></span>[`root_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/root_client)
- <span id="member-root_async_client-3"></span>[`root_async_client: Any`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/root_async_client)
- <span id="member-model_name-4"></span>[`model_name: strModel name to use.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_name)
- <span id="member-temperature-5"></span>[`temperature: float | NoneWhat sampling temperature to use.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/temperature)
- <span id="member-model_kwargs-6"></span>[`model_kwargs: dict[str, Any]Holds any model parameters valid for create call not explicitly specified.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_kwargs)
- <span id="member-openai_api_key-7"></span>[`openai_api_key: SecretStr | Callable[[], str] | Callable[[], Awaitable[str]] | NoneAPI key to use. Can be inferred from the OPENAI_API_KEY environment variable, or specified as a string, or sync or async callable that returns a string. Specify with environment variableexport OPENAI_API_KEY=... from langchain_openai import ChatOpenAI model = ChatOpenAI(model="gpt-5-nano") Specify with a stringfrom langchain_openai import ChatOpenAI model = ChatOpenAI(model="gpt-5-nano", api_key="...") Specify with a sync callablefrom langchain_openai import ChatOpenAI def get_api_key() -> str: # Custom logic to retrieve API key return "..." model = ChatOpenAI(model="gpt-5-nano", api_key=get_api_key) Specify with an async callablefrom langchain_openai import ChatOpenAI async def get_api_key() -> str: # Custom async logic to retrieve API key return "..." model = ChatOpenAI(model="gpt-5-nano", api_key=get_api_key)`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_api_key)
- <span id="member-openai_api_base-8"></span>[`openai_api_base: str | NoneBase URL path for API requests, leave blank if not using a proxy or service emulator. Resolution order (first match wins): Explicit base_url (or openai_api_base) kwarg. Env var OPENAI_API_BASE (read by LangChain at init). Env var OPENAI_BASE_URL (read by the underlying openai SDK client). OPENAI_BASE_URL is also inspected by LangChain only to decide whether to default-enable stream_usage — when set, the default is left off because many non-OpenAI endpoints do not support streaming token usage.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_api_base)
- <span id="member-openai_organization-9"></span>[`openai_organization: str | NoneAutomatically inferred from env var OPENAI_ORG_ID if not provided.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_organization)
- <span id="member-openai_proxy-10"></span>[`openai_proxy: str | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/openai_proxy)
- <span id="member-request_timeout-11"></span>[`request_timeout: float | tuple[float, float] | Any | NoneTimeout for requests to OpenAI completion API. Can be float, httpx.Timeout or None.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/request_timeout)
- <span id="member-stream_usage-12"></span>[`stream_usage: bool | NoneWhether to include usage metadata in streaming output. If enabled, an additional message chunk will be generated during the stream including usage metadata. This parameter is enabled unless openai_api_base is set or the model is initialized with a custom client, as many chat completions APIs do not support streaming token usage. Behavior changed in langchain-openai 0.3.35Enabled for default base URL and client.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stream_usage)
- <span id="member-max_retries-13"></span>[`max_retries: int | NoneMaximum number of retries to make when generating.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/max_retries)
- <span id="member-presence_penalty-14"></span>[`presence_penalty: float | NonePenalizes repeated tokens.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/presence_penalty)
- <span id="member-frequency_penalty-15"></span>[`frequency_penalty: float | NonePenalizes repeated tokens according to frequency.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/frequency_penalty)
- <span id="member-seed-16"></span>[`seed: int | NoneSeed for generation`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/seed)
- <span id="member-logprobs-17"></span>[`logprobs: bool | NoneWhether to return logprobs.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/logprobs)
- <span id="member-top_logprobs-18"></span>[`top_logprobs: int | NoneNumber of most likely tokens to return at each token position, each with an associated log probability. logprobs must be set to true if this parameter is used.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/top_logprobs)
- <span id="member-logit_bias-19"></span>[`logit_bias: dict[int, int] | NoneModify the likelihood of specified tokens appearing in the completion.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/logit_bias)
- <span id="member-streaming-20"></span>[`streaming: boolWhether to stream the results or not.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/streaming)
- <span id="member-n-21"></span>[`n: int | NoneNumber of chat completions to generate for each prompt.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/n)
- <span id="member-top_p-22"></span>[`top_p: float | NoneTotal probability mass of tokens to consider at each step.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/top_p)
- <span id="member-max_tokens-23"></span>[`max_tokens: int | NoneMaximum number of tokens to generate.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/max_tokens)
- <span id="member-reasoning_effort-24"></span>[`reasoning_effort: str | NoneConstrains effort on reasoning for reasoning models. For use with the Chat Completions API. Reasoning models only. Currently supported values are 'minimal', 'low', 'medium', and 'high'. Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response. Changing reasoning effort mid-conversationChanging this value part-way through a conversation changes a request-level parameter, which invalidates the cached prompt prefix. Models that support it (currently GPT-6) can instead carry the new effort in a configuration_update item attached to the message that should start using it: HumanMessage( [ {"type": "configuration_update", "reasoning": {"effort": "high"}}, {"type": "text", "text": "Analyze the failure modes."}, ] ) The new effort applies from that message onward, until another update overrides it.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/reasoning_effort)
- <span id="member-reasoning-25"></span>[`reasoning: dict[str, Any] | NoneReasoning parameters for reasoning models. None disables reasoning. For use with the Responses API. reasoning={ "effort": None, # Default None; can be "low", "medium", or "high" "summary": "auto", # Can be "auto", "concise", or "detailed" }`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/reasoning)
- <span id="member-verbosity-26"></span>[`verbosity: str | NoneControls the verbosity level of responses for reasoning models. For use with the Responses API. Currently supported values are 'low', 'medium', and 'high'.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/verbosity)
- <span id="member-tiktoken_model_name-27"></span>[`tiktoken_model_name: str | NoneThe model name to pass to tiktoken when using this class. Tiktoken is used to count the number of tokens in documents to constrain them to be under a certain limit. By default, when set to None, this will be the same as the embedding model name. However, there are some cases where you may want to use this Embedding class with a model name not supported by tiktoken. This can include when using Azure embeddings or when using one of the many model providers that expose an OpenAI-like API but with different models. In those cases, in order to avoid erroring when tiktoken is called, you can specify a model name to use here.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/tiktoken_model_name)
- <span id="member-default_headers-28"></span>[`default_headers: Mapping[str, str] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/default_headers)
- <span id="member-default_query-29"></span>[`default_query: Mapping[str, object] | None`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/default_query)
- <span id="member-http_client-30"></span>[`http_client: Any | NoneOptional httpx.Client. Only used for sync invocations. Must specify http_async_client as well if you'd like a custom client for async invocations.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_client)
- <span id="member-http_async_client-31"></span>[`http_async_client: Any | NoneOptional httpx.AsyncClient. Only used for async invocations. Must specify http_client as well if you'd like a custom client for sync invocations.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_async_client)
- <span id="member-http_socket_options-32"></span>[`http_socket_options: Sequence[tuple[int, int, int]] | NoneTCP socket options applied to the httpx transports built by this instance. Defaults to a conservative TCP-keepalive + TCP_USER_TIMEOUT profile that targets a ~2-minute bound on silent connection hangs (silent mid-stream peer loss, gVisor/NAT idle timeouts, silent TCP black holes) on platforms that support the full option set. On platforms that only support a subset (macOS without TCP_USER_TIMEOUT, Windows with only SO_KEEPALIVE, minimal kernels), unsupported options are silently dropped and the bound degrades to whatever the remaining options + OS defaults provide — still better than indefinite hang. Accepted values: None (default): use env-driven defaults. Matches the "unset" convention used by http_client elsewhere on this class. () (empty): disable socket-option injection entirely. Inherits the OS defaults and restores httpx's native env-proxy auto-detection. A non-empty sequence of (level, option, value) tuples: explicit override; passed verbatim to the transport (not filtered). Unsupported options raise OSError at connect time rather than being silently dropped — the user chose them explicitly. Environment variables (only consulted when this field is None): LANGCHAIN_OPENAI_TCP_KEEPALIVE (set to 0 to disable entirely — the kill-switch), LANGCHAIN_OPENAI_TCP_KEEPIDLE, LANGCHAIN_OPENAI_TCP_KEEPINTVL, LANGCHAIN_OPENAI_TCP_KEEPCNT, LANGCHAIN_OPENAI_TCP_USER_TIMEOUT_MS. Applied per side: if http_client is supplied, the sync path uses that user-owned client's socket options as-is; the async path still gets http_socket_options applied to its default builder (and vice-versa for http_async_client). Supply both to take full control. Interaction with env-proxy auto-detectionWhen a custom httpx transport is active, httpx disables its native env-proxy auto-detection (HTTP_PROXY / HTTPS_PROXY / ALL_PROXY / NO_PROXY and macOS/Windows system proxy settings). To keep the default shape safe, ChatOpenAI detects the "proxy-env-shadow" pattern and skips the custom transport entirely when all of the following hold: http_socket_options is left at its default (None) No http_client or http_async_client supplied No openai_proxy supplied A proxy env var or system proxy is visible to httpx On that specific shape, the instance falls back to pre-PR behavior and httpx's env-proxy auto-detection applies (a one-time INFO log records the bypass for observability). If you explicitly set http_socket_options=[...] while a proxy env var is also set, no bypass — you opted into the transport, and a one-time WARNING records the shadowing. Set http_socket_options=() or LANGCHAIN_OPENAI_TCP_KEEPALIVE=0 to disable transport injection explicitly, or pass a fully-configured http_async_client / http_client to take full control. The openai_proxy constructor kwarg is unaffected — socket options are applied cleanly through the proxied transport on that path.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/http_socket_options)
- <span id="member-stream_chunk_timeout-33"></span>[`stream_chunk_timeout: float | NonePer-chunk wall-clock timeout (seconds) on async streaming responses. Applies to async invocations only (astream, ainvoke with streaming, etc.). Sync streaming (stream) is not affected. Fires between content chunks yielded by the openai SDK's streaming iterator (i.e., each call to __anext__ on the response). Crucially, this is not the same as httpx's timeout.read: httpx's read timeout is inter-byte and gets reset every time any bytes arrive on the socket — including OpenAI's SSE keepalive comments (: keepalive) that trickle down during long model generations. A stream that's silent on content but still producing keepalives looks alive forever to httpx. stream_chunk_timeout measures the gap between parsed chunks. The openai SDK's SSE parser consumes keepalive comments internally and does not emit them as chunks, so keepalives do not reset this timer. It fires on genuine content silence. When it fires, a StreamChunkTimeoutError (subclass of asyncio.TimeoutError) is raised with a self-describing message naming this knob, the env-var override, the model, and the number of chunks received before the stall. A WARNING log with extra={"source": "stream_chunk_timeout", "timeout_s": <value>, "model_name": <value>, "chunks_received": <value>} also fires so aggregate logging can distinguish app-layer timeouts from transport-layer failures. Defaults to 120s. Set to None or 0 to disable. Overridable via the LANGCHAIN_OPENAI_STREAM_CHUNK_TIMEOUT_S env var. Negative values (from either the env var or the constructor kwarg — e.g., hydrated from YAML/JSON configs) fall back to the default with a WARNING log rather than silently disabling the wrapper, so a misconfigured value still boots safely and the fallback is visible.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stream_chunk_timeout)
- <span id="member-stop-34"></span>[`stop: list[str] | str | NoneDefault stop sequences.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/stop)
- <span id="member-extra_body-35"></span>[`extra_body: Mapping[str, Any] | NoneOptional additional JSON properties to include in the request parameters when making requests to OpenAI compatible APIs, such as vLLM, LM Studio, or other providers. This is the recommended way to pass custom parameters that are specific to your OpenAI-compatible API provider but not part of the standard OpenAI API. Examples: LM Studio TTL parameter: extra_body={"ttl": 300} vLLM custom parameters: extra_body={"use_beam_search": True} Any other provider-specific parameters WarningDo not use model_kwargs for custom parameters that are not part of the standard OpenAI API, as this will cause errors when making API calls. Use extra_body instead.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/extra_body)
- <span id="member-include_response_headers-36"></span>[`include_response_headers: boolWhether to include response headers in the output message response_metadata. Note: some inference providers return additional metadata (such as served model names) in the response headers. Enable to capture these metadata.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/include_response_headers)
- <span id="member-disabled_params-37"></span>[`disabled_params: dict[str, Any] | NoneParameters of the OpenAI client or chat.completions endpoint that should be disabled for the given model. Should be specified as {"param": None | ['val1', 'val2']} where the key is the parameter and the value is either None, meaning that parameter should never be used, or it's a list of disabled values for the parameter. For example, older models may not support the 'parallel_tool_calls' parameter at all, in which case disabled_params={"parallel_tool_calls": None} can be passed in. If a parameter is disabled then it will not be used by default in any methods, e.g. in with_structured_output. However this does not prevent a user from directly passed in the parameter during invocation.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/disabled_params)
- <span id="member-context_management-38"></span>[`context_management: list[dict[str, Any]] | NoneConfiguration for context management.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/context_management)
- <span id="member-include-39"></span>[`include: list[str] | NoneAdditional fields to include in generations from Responses API. Supported values: 'file_search_call.results' 'message.input_image.image_url' 'computer_call_output.output.image_url' 'reasoning.encrypted_content' 'code_interpreter_call.outputs'`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/include)
- <span id="member-prompt_cache_options-40"></span>[`prompt_cache_options: dict[str, Any] | NoneOptions controlling OpenAI prompt cache behavior.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/prompt_cache_options)
- <span id="member-service_tier-41"></span>[`service_tier: str | NoneLatency tier for request. Options are 'auto', 'default', or 'flex'. Relevant for users of OpenAI's scale tier service.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/service_tier)
- <span id="member-store-42"></span>[`store: bool | NoneIf True, OpenAI may store response data for future use. Defaults to True for the Responses API and False for the Chat Completions API.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/store)
- <span id="member-truncation-43"></span>[`truncation: str | NoneTruncation strategy (Responses API). Can be 'auto' or 'disabled' (default). If 'auto', model may drop input items from the middle of the message sequence to fit the context window.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/truncation)
- <span id="member-use_previous_response_id-44"></span>[`use_previous_response_id: boolIf True, always pass previous_response_id using the ID of the most recent response. Responses API only. Input messages up to the most recent response will be dropped from request payloads. For example, the following two are equivalent: model = ChatOpenAI( model="...", use_previous_response_id=True, ) model.invoke( [ HumanMessage("Hello"), AIMessage("Hi there!", response_metadata={"id": "resp_123"}), HumanMessage("How are you?"), ] ) model = ChatOpenAI(model="...", use_responses_api=True) model.invoke([HumanMessage("How are you?")], previous_response_id="resp_123")`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_previous_response_id)
- <span id="member-use_responses_api-45"></span>[`use_responses_api: bool | NoneWhether to use the Responses API instead of the Chat API. If not specified, set to True when instance settings require the Responses API,`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/use_responses_api)
- <span id="member-output_version-46"></span>[`output_version: str | NoneVersion of AIMessage output format to use. This field is used to roll-out new output formats for chat model AIMessage responses in a backwards-compatible way. Supported values: 'v0': AIMessage format as of langchain-openai 0.3.x. 'responses/v1': Formats Responses API output items into AIMessage content blocks (Responses API only) 'v1': v1 of LangChain cross-provider standard. Behavior changed in langchain-openai 1.0.0Default updated to "responses/v1".`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/output_version)
- <span id="member-model_config-47"></span>[`model_config`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model_config)
- <span id="member-model-48"></span>[`model: strSame as model_name.`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/model)

## 方法 {#methods}

- <span id="member-build_extra-0"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/build_extra)
- <span id="member-validate_temperature-1"></span>[`validate_temperature()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/validate_temperature)
- <span id="member-validate_environment-2"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/validate_environment)
- <span id="member-get_token_ids-3"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_token_ids)
- <span id="member-get_num_tokens_from_messages-4"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_num_tokens_from_messages)
- <span id="member-bind_tools-5"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/bind_tools)
- <span id="member-with_structured_output-6"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/with_structured_output)

## 继承自 `BaseChatModel`

- <span id="inherited-BaseChatModel-rate_limiter-0"></span>[`rate_limiter`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/rate_limiter)
- <span id="inherited-BaseChatModel-disable_streaming-1"></span>[`disable_streaming`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/disable_streaming)
- <span id="inherited-BaseChatModel-profile-2"></span>[`profile`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/profile)
- <span id="inherited-BaseChatModel-OutputType-3"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/OutputType)
- <span id="inherited-BaseChatModel-invoke-0"></span>[`invoke`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke)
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


## 继承自 `BaseLanguageModel`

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
- <span id="inherited-BaseLanguageModel-get_num_tokens-4"></span>[`get_num_tokens()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens)


## 继承自 `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)


## 继承自 `Serializable`

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)


## 继承自 `Runnable`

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
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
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
