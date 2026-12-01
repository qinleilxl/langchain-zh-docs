---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint
title: Checkpoint
kind: class
descriptionZh: 图在指定时刻的状态快照。
qualifiedName: langgraph.checkpoint.base.Checkpoint
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L93
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

图在指定时刻的状态快照。

这是 `TypedDict`，各键均为必填。

## 签名 {#signature}

```python
class Checkpoint(TypedDict):
    v: int
    id: str
    ts: str
    channel_values: dict[str, Any]
    channel_versions: ChannelVersions
    versions_seen: dict[str, ChannelVersions]
    updated_channels: list[str] | None
```

## 构造 {#constructors}

<span id="member-__init__-0"></span>

用带相应键的字典构造；字段名称与类型见下方。

## 字段 {#properties}

- <span id="member-v-0"></span>[`v`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/v)：`int`。检查点格式的版本号。
- <span id="member-id-1"></span>[`id`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/id)：`str`。检查点的标识。
- <span id="member-ts-2"></span>[`ts`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/ts)：`str`。检查点的时间戳，格式为 ISO 8601。
- <span id="member-channel_values-3"></span>[`channel_values`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/channel_values)：`dict[str, Any]`。生成检查点时各通道的值。
- <span id="member-channel_versions-4"></span>[`channel_versions`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/channel_versions)：`ChannelVersions`。生成检查点时各通道的版本。
- <span id="member-versions_seen-5"></span>[`versions_seen`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/versions_seen)：`dict[str, ChannelVersions]`。记录每个节点已处理的通道版本。
- <span id="member-updated_channels-6"></span>[`updated_channels`](https://reference.langchain.com/python/langgraph.checkpoint/base/Checkpoint/updated_channels)：`list[str] | None`。在此检查点中已更新的通道名称。

## 相关文档 {#related-docs}

- [检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers)
