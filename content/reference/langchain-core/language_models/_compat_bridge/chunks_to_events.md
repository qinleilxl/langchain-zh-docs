---
source: https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/chunks_to_events
title: chunks_to_events
kind: function
descriptionZh: 将 `ChatGenerationChunk` 流转换为协议事件。
qualifiedName: langchain_core.language_models._compat_bridge.chunks_to_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_compat_bridge.py#L586
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 `ChatGenerationChunk` 流转换为协议事件。

按源端标识符分别跟踪每个块。Anthropic 等供应商可能按索引交错传输并行工具调用的分块：每个首次出现的块都会获得一个 `content-block-start`，它的增量始终沿用同一个传输索引，到消息结束时还未关闭的块都会完成。源端标识符取自内容块的 `index` 字段（可为整数或字符串），并被映射为连续的 `uint` 传输索引。

## 签名 {#signature}

```python
def chunks_to_events(
    chunks: Iterator[ChatGenerationChunk],
    *,
    message_id: str | None=None,
    generation_info: dict[str, Any] | None=None,
) -> Iterator[MessagesData]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="chunks"></span>`chunks` | `Iterator[ChatGenerationChunk]` | 是 | 由 `_stream()` 产生的 `ChatGenerationChunk` 迭代器。 |
| <span id="message_id"></span>`message_id` | `str \| None` | 否 | 可选的稳定消息 ID。 默认值：`None`。 |
| <span id="generation_info"></span>`generation_info` | `dict[str, Any] \| None` | 否 | 可选的累加器，收集仅用于跟踪的网关元数据。 默认值：`None`。 |

## 产出值 {#yields}

`MessagesData` 生命周期事件。
