---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer/process"
title: "process"
qualifiedName: "langchain.agents.middleware.internal_call_transformer.InternalCallTransformer.process"
descriptionZh: "让 `MessagesTransformer` 忽略带标记的 `messages` 事件，然后将这些事件丢弃。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/internal_call_transformer.py#L76"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

让 `MessagesTransformer` 忽略带标记的 `messages` 事件，然后将这些事件丢弃。

## 签名 {#signature}

```python
def process(
    self,
    event: ProtocolEvent,
) -> bool:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="event"></span>`event` | `ProtocolEvent` | 是 | 要观察的协议事件；必要时会修改该事件。 |

## 返回值 {#returns}

`bool`

对于带标记的内部调用，返回 `False`，使其不出现在原始事件日志及 `run.messages` 中；其他情况返回 `True`。
