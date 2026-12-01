---
source: https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic
title: ChatAnthropic
kind: class
descriptionZh: Anthropic Claude 聊天模型及其示例、属性和方法。
status: translated
qualifiedName: langchain_anthropic.chat_models.ChatAnthropic
version: 1.7.10
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1323
licenseSource: https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE
---

Anthropic（Claude）聊天模型。

如需教程、功能演示和示例，请参阅 [LangChain 的 `ChatAnthropic` 文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic)。

有关最新模型列表、功能和价格，请参阅 [Claude 平台文档](https://platform.claude.com/docs/en/about-claude/models/overview)。


## 签名 {#signature}



```python
ChatAnthropic()
```


## 说明和示例 {#description}


**示例：**


```python
# pip install -U langchain-anthropic
# export ANTHROPIC_API_KEY="your-api-key"

from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(
    model="claude-sonnet-4-5-20250929",
    # temperature=,
    # max_tokens=,
    # timeout=,
    # max_retries=,
    # base_url="...",
    # Refer to API reference for full list of parameters
)
```

**在对话进行中添加工具：**


```python
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_anthropic import ChatAnthropic

model = ChatAnthropic(model="claude-opus-5-5")
model.invoke(
    [
        HumanMessage("What time is it?"),
        SystemMessage(
            [
                {
                    "type": "tool_addition",
                    "tool": {
                        "type": "tool_definition",
                        "definition": {
                            "name": "get_time",
                            "description": "Get the current time.",
                            "input_schema": {
                                "type": "object",
                                "properties": {},
                            },
                        },
                    },
                }
            ]
        ),
    ]
)
```

**注意：**

每次调用模型时，未明确支持的参数都会原样传给 [`Anthropic.messages.create(...)`](https://platform.claude.com/docs/en/api/python/messages/create)。


## 继承 {#extends}


- `BaseChatModel`


## 属性 {#properties}


- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/model_config)
- <span id="member-model-1"></span>[`model: strModel name to use.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/model)
- <span id="member-max_tokens-2"></span>[`max_tokens: int | NoneDenotes the number of tokens to predict per generation. If not specified, this is set dynamically using the model's max_output_tokens from its model profile. See docs on model profiles for more information.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/max_tokens)
- <span id="member-temperature-3"></span>[`temperature: float | NoneA non-negative float that tunes the degree of randomness in generation.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/temperature)
- <span id="member-top_k-4"></span>[`top_k: int | NoneNumber of most likely tokens to consider at each step.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/top_k)
- <span id="member-top_p-5"></span>[`top_p: float | NoneTotal probability mass of tokens to consider at each step.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/top_p)
- <span id="member-default_request_timeout-6"></span>[`default_request_timeout: float | NoneTimeout for requests to Claude API.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/default_request_timeout)
- <span id="member-max_retries-7"></span>[`max_retries: intNumber of retries allowed for requests sent to the Claude API.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/max_retries)
- <span id="member-stop_sequences-8"></span>[`stop_sequences: list[str] | NoneDefault stop sequences.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/stop_sequences)
- <span id="member-anthropic_api_url-9"></span>[`anthropic_api_url: str | NoneBase URL for API requests. Only specify if using a proxy or service emulator. If a value isn't passed in, will attempt to read the value first from ANTHROPIC_API_URL and if that is not set, ANTHROPIC_BASE_URL. If LANGSMITH_GATEWAY is set, it is used as a fallback after those env vars.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/anthropic_api_url)
- <span id="member-anthropic_api_key-10"></span>[`anthropic_api_key: SecretStrAutomatically read from env var ANTHROPIC_API_KEY if not provided. If LANGSMITH_GATEWAY is enabled and the base URL points at the gateway, LANGSMITH_GATEWAY_API_KEY is used instead.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/anthropic_api_key)
- <span id="member-anthropic_proxy-11"></span>[`anthropic_proxy: str | NoneProxy to use for the Anthropic clients, will be used for every API call. If not provided, will attempt to read from the ANTHROPIC_PROXY environment variable.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/anthropic_proxy)
- <span id="member-default_headers-12"></span>[`default_headers: Mapping[str, str] | NoneHeaders to pass to the Anthropic clients, will be used for every API call.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/default_headers)
- <span id="member-betas-13"></span>[`betas: list[str] | NoneList of beta features to enable. If specified, invocations will be routed through client.beta.messages.create. Example: #!python betas=["token-efficient-tools-2025-02-19"]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/betas)
- <span id="member-model_kwargs-14"></span>[`model_kwargs: dict[str, Any]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/model_kwargs)
- <span id="member-streaming-15"></span>[`streaming: boolWhether to use streaming or not.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/streaming)
- <span id="member-stream_usage-16"></span>[`stream_usage: boolWhether to include usage metadata in streaming output. If True, additional message chunks will be generated during the stream including usage metadata.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/stream_usage)
- <span id="member-thinking-17"></span>[`thinking: dict[str, Any] | NoneParameters for Claude reasoning. Examples: #!python {"type": "enabled", "budget_tokens": 10_000} (pre-4.7 models) #!python {"type": "adaptive"} (Opus 4.6+, Opus 5, Opus 5.5, Sonnet 5) #!python {"type": "adaptive", "display": "summarized"} (Opus 4.7+, Opus 5, Opus 5.5, Sonnet 5) #!python {"type": "disabled"} (Opus 5 and Sonnet 5, where adaptive thinking is on by default) Claude Opus 4.7+, Opus 5, Opus 5.5, and Sonnet 5budget_tokens is removed on these models — use {"type": "adaptive"} with output_config.effort to control reasoning effort. The default display is "omitted"; set it to "summarized" to receive summarized reasoning in the response. On Opus 5, disabled thinking is supported only at "high" effort or below. On Opus 5.5, thinking can't be disabled; omit thinking and use output_config.effort.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/thinking)
- <span id="member-output_config-18"></span>[`output_config: dict[str, Any] | NoneConfiguration options for the model's output. Supports the following keys: effort: Controls how many tokens Claude uses when responding. One of "max", "xhigh", "high", "medium", or "low". format: Structured output format configuration (typically set via with_structured_output). task_budget: Advisory token budget for an agentic loop (beta). E.g., #!python {"type": "tokens", "total": 128_000}. Example: .. code-block:: python ChatAnthropic( model="claude-opus-4-7", output_config={ "effort": "xhigh", "task_budget": {"type": "tokens", "total": 128_000}, }, ) See Anthropic docs on extended output.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/output_config)
- <span id="member-reasoning_effort-19"></span>[`reasoning_effort: Literal['max', 'xhigh', 'high', 'medium', 'low'] | NoneReasoning effort. Configures output_config.effort. If thinking isn't set explicitly, defaults it to {"type": "adaptive", "display": "summarized"}. Can also be passed at call time (for example, model.invoke(..., reasoning_effort="high")). effort aliaseffort is also accepted as an alias for this field, at both construction and call time. If both effort and reasoning_effort are set, effort wins (Pydantic's alias-resolution precedence). NoteOn most models, setting reasoning_effort to 'high' produces exactly the same behavior as omitting the parameter altogether. On Opus 5.5 the default is 'medium'. Example: reasoning_effort="medium"`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/reasoning_effort)
- <span id="member-mcp_servers-20"></span>[`mcp_servers: list[dict[str, Any]] | NoneList of MCP servers to use for the request. Example: #!python mcp_servers=[{"type": "url", "url": "https://mcp.example.com/mcp", "name": "example-mcp"}]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/mcp_servers)
- <span id="member-context_management-21"></span>[`context_management: dict[str, Any] | NoneConfiguration for context management.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/context_management)
- <span id="member-container-22"></span>[`container: dict[str, Any] | str | NoneCode execution container for the request. Either a container ID from a previous response, or a dict of container parameters — notably skills to load into the container. Skills require a code execution tool to be bound. model = ChatAnthropic( model="claude-opus-5", container={ "skills": [{"type": "anthropic", "skill_id": "pptx", "version": "latest"}] }, ).bind_tools([{"type": "code_execution_20260521", "name": "code_execution"}]) Can also be passed at call time, which overrides the value set here.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/container)
- <span id="member-reuse_last_container-23"></span>[`reuse_last_container: bool | NoneAutomatically reuse container from most recent response (code execution). When using the built-in code execution tool, model responses will include container metadata. Set reuse_last_container=True to automatically reuse the container from the most recent response for subsequent invocations.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/reuse_last_container)
- <span id="member-inference_geo-24"></span>[`inference_geo: str | NoneControls where model inference runs. See Anthropic's data residency docs for more information.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/inference_geo)
- <span id="member-user_profile_id-25"></span>[`user_profile_id: str | NoneUser profile ID to attribute the request to. Use when acting on behalf of a party other than your organization. Setting this automatically enables the required user-profiles beta, routing the request through client.beta.messages.create. Can also be passed at call time, which overrides the value set here (for example, model.invoke(..., user_profile_id="uprof_...")).`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/user_profile_id)
- <span id="member-effort-26"></span>[`effort: Literal['max', 'xhigh', 'high', 'medium', 'low'] | NoneAlias for reasoning_effort.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/effort)
- <span id="member-lc_secrets-27"></span>[`lc_secrets: dict[str, str]Return a mapping of secret keys to environment variables.`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/lc_secrets)


## 方法 {#methods}


- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/is_lc_serializable)
- <span id="member-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/get_lc_namespace)
- <span id="member-set_default_max_tokens-2"></span>[`set_default_max_tokens()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/set_default_max_tokens)
- <span id="member-build_extra-3"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/build_extra)
- <span id="member-bind_tools-4"></span>[`bind_tools()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools)
- <span id="member-with_structured_output-5"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/with_structured_output)
- <span id="member-get_num_tokens_from_messages-6"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/get_num_tokens_from_messages)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1323)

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

### `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

### `Serializable`

- <span id="inherited-Serializable-lc_attributes-0"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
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

- [Build a SQL assistant with on-demand skills](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant)
- [How to filter experiments in the UI](https://docs.langchain.com/langsmith/filter-experiments-ui)
- [人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop)
- [MESSAGE_COERCION_FAILURE](https://docs.langchain.com/oss/python/langchain/errors/MESSAGE_COERCION_FAILURE)
- [Models](https://docs.langchain.com/oss/python/langchain/models)
