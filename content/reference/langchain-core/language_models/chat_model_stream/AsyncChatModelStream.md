---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream
title: AsyncChatModelStream
kind: class
descriptionZh: 针对单次 LLM 响应、按消息提供的异步流式对象。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncChatModelStream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1346
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

针对单次 LLM 响应、按消息提供的异步流式对象。

由 `BaseChatModel.astream_events(version="v3")` 返回。后台生产任务将内容块事件送入此对象。

投影：

- `.text`：可异步迭代文本增量，也可等待获取完整文本。
- `.reasoning`：可异步迭代推理增量，也可等待取得完整结果。
- `.tool_calls`：可异步迭代 `ToolCallChunk` 增量，也可等待获取 `list[ToolCall]`。
- `.output`：可等待获取组装后的 `AIMessage`。

流结束后，可通过 `.output.usage_metadata` 获取用量信息。

**输出始终采用 v1 内容块格式**

无论模型的 `output_version` 设置为何值，组装后消息的内容始终是 v1 协议块列表。完整原因见 `ChatModelStream`。

既可等待流本身（`msg = await stream`），也可对它执行异步迭代（`async for event in stream`）。

## 签名 {#signature}

```python
AsyncChatModelStream(
    *,
    namespace: list[str] | None=None,
    node: str | None=None,
    message_id: str | None=None,
)
```

## 继承关系 {#extends}

- `_ChatModelStreamBase`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    namespace: list[str] | None=None,
    node: str | None=None,
    message_id: str | None=None,
) -> None: ...
```

| 名称 | 类型 |
| --- | --- |
| `namespace` | `list[str] \| None` |
| `node` | `str \| None` |
| `message_id` | `str \| None` |

## 属性 {#properties}

- <span id="member-text-0"></span>[`text: AsyncTextProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/text)：文本内容：可异步迭代 `str` 增量，也可等待获取完整文本。
- <span id="member-reasoning-1"></span>[`reasoning: AsyncTextProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/reasoning)：推理内容，接口与 `text` 属性相同。
- <span id="member-tool_calls-2"></span>[`tool_calls: AsyncProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/tool_calls)：工具调用：可异步迭代，也可等待获取最终列表。
- <span id="member-output-3"></span>[`output: AsyncProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/output)：组装后的 `AIMessage`，可以等待获取。

## 方法 {#methods}

- <span id="member-set_arequest_more-0"></span>[`set_arequest_more()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/set_arequest_more)：将异步推进回调传给每个投影。
- <span id="member-set_start-1"></span>[`set_start()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/set_start)：为此流及其投影设置延迟启动回调。
- <span id="member-aclose-2"></span>[`aclose()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/aclose)：取消后台生产任务并释放资源。
- <span id="member-fail-3"></span>[`fail()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/fail)：将基础投影和异步专用投影一并置于错误状态。
