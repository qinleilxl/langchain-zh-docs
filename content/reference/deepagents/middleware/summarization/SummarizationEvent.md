---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationEvent
title: SummarizationEvent
kind: class
descriptionZh: 记录一次对话摘要事件。
qualifiedName: deepagents.middleware.summarization.SummarizationEvent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L158
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

记录一次对话摘要事件。

## 签名 {#signature}

```python
SummarizationEvent()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    cutoff_index: int,
    cutoff_message_id: NotRequired[str | None],
    summary_message: HumanMessage,
    file_path: str | None,
    created_at_index: NotRequired[int],
)
```

## 字段与属性 {#properties}

- <span id="member-cutoff_index-0"></span>[`cutoff_index`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationEvent/cutoff_index)（`int`）：生成摘要时在消息列表中的截断位置。
- <span id="member-cutoff_message_id-1"></span>[`cutoff_message_id`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationEvent/cutoff_message_id)（`NotRequired[str | None]`）：`cutoff_index` 处消息的 ID。较早的消息被移除后，此 ID 仍然有效。若该消息没有 ID，则为 `None`；早期版本生成的事件可能没有此字段。
- <span id="member-summary_message-2"></span>[`summary_message`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationEvent/summary_message)（`HumanMessage`）：包含摘要的 `HumanMessage`。
- <span id="member-file_path-3"></span>[`file_path`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationEvent/file_path)（`str | None`）：对话历史另存的文件路径；另存失败时为 `None`。
- <span id="member-created_at_index-4"></span>[`created_at_index`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationEvent/created_at_index)（`NotRequired[int]`）：生成摘要时状态中的消息数量。从 `cutoff_index` 到此索引之前的消息均按摘要前的原样保留。Claude 会将每个推理块绑定到它之前的会话内容；一旦会话改变，请求可能被拒绝。因此发给模型时会省去这些推理块。早期版本生成的事件可能没有此字段。
