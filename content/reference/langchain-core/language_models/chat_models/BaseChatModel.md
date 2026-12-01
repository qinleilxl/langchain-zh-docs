---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel
title: BaseChatModel
kind: class
descriptionZh: 聊天模型集成的抽象基类。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L325
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

实现自定义聊天模型时继承此类。实例遵循 [`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable) 接口，可直接调用模型，也可组合成新的可运行组件。

## 签名 {#signature}

```python
BaseChatModel(
    self,
    *args: Any,
    **kwargs: Any,
)
```

## 说明 {#description}

### 执行模型调用 {#key-imperative-methods}

调用方法遵循 [`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable) 接口。下表列出最常用的方法。

| 方法 | 输入 | 输出 | 说明 |
| --- | --- | --- | --- |
| [`invoke`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke) | `LanguageModelInput` | `AIMessage` | 同步调用一次模型。 |
| `ainvoke` | `LanguageModelInput` | `AIMessage` | 异步调用；默认使用执行器运行同步调用。 |
| [`stream`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream) | `LanguageModelInput` | `Iterator[AIMessageChunk]` | 同步流式输出；不支持流式时可回退到 `invoke`。 |
| `astream` | `LanguageModelInput` | `AsyncIterator[AIMessageChunk]` | 异步流式输出；不支持流式时可回退到 `ainvoke`。 |
| [`astream_events`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream_events) | `LanguageModelInput` | `AsyncIterator[StreamEvent]`（v1/v2） | 输出模型调用事件，如 `on_chat_model_start`、`on_chat_model_stream` 和 `on_chat_model_end`。 |
| [`batch`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch) / `abatch` | 一组输入 | 一组结果 | 批量执行同步或异步调用。 |
| [`batch_as_completed`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed) / `abatch_as_completed` | 一组输入 | 原始索引及对应结果 | 按结果完成的顺序产出。 |

### 创建新的 Runnable {#key-declarative-methods}

| 方法 | 说明 |
| --- | --- |
| [`bind_tools`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind_tools) | 绑定可调用的工具。 |
| [`with_structured_output`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/with_structured_output) | 按定义的模式处理模型输出。 |
| `with_retry` | 调用失败时按策略重试。 |
| `with_fallbacks` | 调用失败时尝试备用模型。 |
| [`configurable_fields`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields) | 声明可通过 `RunnableConfig` 在运行时配置的字段。 |
| `configurable_alternatives` | 声明可在运行时切换的备选模型。 |

### 自定义聊天模型 {#creating-custom-chat-model}

| 方法或属性 | 说明 | 实现要求 |
| --- | --- | --- |
| `_generate` | 根据输入生成聊天结果。 | 必需 |
| `_llm_type` | 标识模型类型，用于日志等用途。 | 必需 |
| `_identifying_params` | 为追踪提供标识模型的参数。 | 可选 |
| `_stream` | 实现同步流式输出。 | 可选 |
| `_agenerate` | 实现原生异步生成。 | 可选 |
| `_astream` | 实现原生异步流式输出。 | 可选 |

## 继承关系 {#extends}

- `BaseLanguageModel[AIMessage]`
- `ABC`

## 属性 {#properties}

- `rate_limiter`
- `disable_streaming`
- `output_version`
- `profile`
- `model_config`
- `OutputType`

## 方法 {#methods}

- [`invoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/ainvoke)
- [`stream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream)
- [`astream()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream)
- [`stream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream_events)
- [`astream_events()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream_events)
- [`generate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate)
- [`agenerate()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate)
- [`generate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/generate_prompt)
- [`agenerate_prompt()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/agenerate_prompt)
- [`dict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/dict)
- [`asdict()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/asdict)
- [`bind()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind)
- [`bind_tools()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind_tools)
- [`with_structured_output()`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/with_structured_output)
