---
source: https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/message_to_events
title: message_to_events
kind: function
descriptionZh: 将已完成的消息重放为一组模拟的生命周期事件。
qualifiedName: langchain_core.language_models._compat_bridge.message_to_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_compat_bridge.py#L771
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将已完成的消息重放为一组模拟的生命周期事件。

对于完整返回的消息（来自图节点、检查点或缓存），生成实时调用也会产出的 `message-start`、逐块事件和 `message-finish`。这样，无论消息来源是什么，下游接收的事件格式都一致。

文本和推理块各发出一个包含完整累积内容的 `content-block-delta`；工具调用分块各发出一个包含完整参数的 `tool-call-delta`。已完成的块（如 `tool_call`、`server_tool_call`、`image`）跳过增量，仅发出 `content-block-finish` 事件。

## 签名 {#signature}

```python
def message_to_events(
    msg: BaseMessage,
    *,
    message_id: str | None=None,
) -> Iterator[MessagesData]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="msg"></span>`msg` | `BaseMessage` | 是 | 已完成的消息，通常是 `AIMessage`。 |
| <span id="message_id"></span>`message_id` | `str \| None` | 否 | 可选的稳定消息 ID，未指定时使用 `msg.id`。 默认值：`None`。 |

## 产出值 {#yields}

`MessagesData` 生命周期事件。
