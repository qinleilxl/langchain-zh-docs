---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event"
title: "on_stream_event"
qualifiedName: "langchain_core.callbacks.base.LLMManagerMixin.on_stream_event"
descriptionZh: "每当 `stream_events(version=\"v3\")` 产生一条协议事件时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L128"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每当 `stream_events(version="v3")` 产生一条协议事件时调用。

异步方法 `astream_events(version="v3")` 也会触发此回调。

每条 `MessagesData` 事件会触发一次回调，包括 `message-start`、每个内容块的 `content-block-start`、`content-block-delta`、`content-block-finish`，以及 `message-finish`。它类似 v1 流式输出中的 `on_llm_new_token`，但以事件为单位，而非以输出片段为单位。一个片段可以对应多条事件，例如 `content-block-start` 和相应的第一条 `content-block-delta`。事件也明确标示了各阶段的起止边界。

无论提供方通过 `_stream_chat_model_events` 原生生成事件，还是经兼容层把输出片段转换为事件，此回调的行为都相同。观察方收到的是相同的事件流，不受底层模型输出方式影响。

v1 的 `stream()` 和 `astream()` 不会触发此回调，请继续使用 `on_llm_new_token`。它只增加新的回调：`on_chat_model_start`、`on_llm_end` 和 `on_llm_error` 在 v2 调用中仍和 v1 一样触发。

## 签名 {#signature}

```python
def on_stream_event(
    self,
    event: MessagesData,
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    **kwargs: Any,
) -> Any:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="event"></span>`event` | `MessagesData` | 是 | 协议事件。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 当前运行的 ID。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

原文开头将此接口标为 `stream_events(version="v3")`，末段在描述其他回调的触发顺序时写作 v2。此处按原文保留该处版本表述；本方法对应的协议事件入口以本页开头的 v3 接口为准。
