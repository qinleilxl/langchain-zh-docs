---
source: "https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM"
title: "AnthropicLLM"
kind: "class"
descriptionZh: "Anthropic 的旧版文本补全大语言模型。"
status: "translated"
qualifiedName: "langchain_anthropic.llms.AnthropicLLM"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/llms.py#L136"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 的旧版文本补全大语言模型。

使用前，请将 API 密钥设置为环境变量 `ANTHROPIC_API_KEY`，或通过构造函数的命名参数传入。


## 签名 {#signature}


~~~python
AnthropicLLM()
~~~


## 说明 {#description}

**示例：**


~~~python
from langchain_anthropic import AnthropicLLM

model = AnthropicLLM(model="claude-sonnet-4-5")
~~~


## 继承 {#extends}

- `LLM`
- `_AnthropicCommon`

## 属性 {#properties}

- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM/model_config)
- <span id="member-lc_secrets-1"></span>[`lc_secrets: dict[str, str]Return a mapping of secret keys to environment variables.`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM/lc_secrets)

## 方法 {#methods}

- <span id="member-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM/is_lc_serializable)
- <span id="member-convert_prompt-1"></span>[`convert_prompt()`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM/convert_prompt)
- <span id="member-get_num_tokens-2"></span>[`get_num_tokens()`](https://reference.langchain.com/python/langchain-anthropic/llms/AnthropicLLM/get_num_tokens)

## 已弃用 {#⚠️-deprecated}

自 0.1.0 起弃用，请改用 `ChatAnthropic`。此类将在 2.0.0 中移除。


## 继承自 `BaseLLM`

- <span id="inherited-BaseLLM-OutputType-0"></span>[`OutputType`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/OutputType)
- <span id="inherited-BaseLLM-invoke-0"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/invoke)
- <span id="inherited-BaseLLM-ainvoke-1"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/ainvoke)
- <span id="inherited-BaseLLM-batch-2"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/batch)
- <span id="inherited-BaseLLM-abatch-3"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/abatch)
- <span id="inherited-BaseLLM-stream-4"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/stream)
- <span id="inherited-BaseLLM-astream-5"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/astream)
- <span id="inherited-BaseLLM-generate_prompt-6"></span>[`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/generate_prompt)
- <span id="inherited-BaseLLM-agenerate_prompt-7"></span>[`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/agenerate_prompt)
- <span id="inherited-BaseLLM-generate-8"></span>[`generate()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/generate)
- <span id="inherited-BaseLLM-agenerate-9"></span>[`agenerate()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/agenerate)
- <span id="inherited-BaseLLM-dict-10"></span>[`dict()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/dict)
- <span id="inherited-BaseLLM-asdict-11"></span>[`asdict()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/asdict)
- <span id="inherited-BaseLLM-save-12"></span>[`save()`](https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/save)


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
- <span id="inherited-BaseLanguageModel-with_structured_output-4"></span>[`with_structured_output()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/with_structured_output)
- <span id="inherited-BaseLanguageModel-get_token_ids-5"></span>[`get_token_ids()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_token_ids)
- <span id="inherited-BaseLanguageModel-get_num_tokens_from_messages-6"></span>[`get_num_tokens_from_messages()`](https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens_from_messages)


## 继承自 `RunnableSerializable`

- <span id="inherited-RunnableSerializable-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)


## 继承自 `Serializable`

- <span id="inherited-Serializable-lc_attributes-0"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-get_lc_namespace-0"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-1"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-2"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-3"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)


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


## 相关指南 {#related-docs}

- [AnthropicLLM 集成](https://docs.langchain.com/oss/python/integrations/llms/anthropic)
