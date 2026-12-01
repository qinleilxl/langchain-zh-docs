---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream
title: ChatModelStream
kind: class
descriptionZh: 针对单次 LLM 响应、按消息提供的同步流式对象。
qualifiedName: langchain_core.language_models.chat_model_stream.ChatModelStream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1190
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

针对单次 LLM 响应、按消息提供的同步流式对象。

由 `BaseChatModel.stream_events(version="v3")` 返回。内容块协议事件会送入此对象，并累积在带类型的投影中。

投影（始终返回同一个已缓存的对象）：

- `.text`：可迭代获取 `str` 增量，用 `str()` 获取完整文本。
- `.reasoning`：与 `.text` 接口相同，用于获取推理内容。
- `.tool_calls`：可迭代获取 `ToolCallChunk` 增量；`.get()` 返回 `list[ToolCall]`。
- `.output`：阻塞属性，返回组装后的 `AIMessage`。

流结束后，可通过 `.output.usage_metadata` 获取用量信息。

**输出始终采用 v1 内容块格式**

无论底层模型的 `output_version` 如何设置，`.output.content` 始终是 v1 协议块列表（如文本、推理、工具调用、图像等）。该属性只控制旧有的 `stream()`、`astream()` 和 `invoke()` 路径。`ChatModelStream` 基于内容块协议，按设计产出 v1 格式。

迭代原始事件：

```python
for event in stream:
    print(event)  # MessagesData dicts
```

## 签名 {#signature}

```python
ChatModelStream(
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

- <span id="member-text-0"></span>[`text: SyncTextProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/text)：文本内容：可迭代获取 `str` 增量，用 `str()` 获取完整文本。
- <span id="member-reasoning-1"></span>[`reasoning: SyncTextProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/reasoning)：推理内容，接口与 `text` 属性相同。
- <span id="member-tool_calls-2"></span>[`tool_calls: SyncProjection`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/tool_calls)：工具调用：可迭代获取 `ToolCallChunk` 增量。
- <span id="member-output-3"></span>[`output: AIMessage`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/output)：组装后的 `AIMessage`，在流结束前会阻塞。

## 方法 {#methods}

- <span id="member-bind_pump-0"></span>[`bind_pump()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/bind_pump)：为独立流绑定推进函数。
- <span id="member-set_start-1"></span>[`set_start()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/set_start)：为此流及其投影设置延迟启动回调。
- <span id="member-set_request_more-2"></span>[`set_request_more()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/set_request_more)：为此流及其全部投影设置拉取回调。
