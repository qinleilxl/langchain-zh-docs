---
kind: "type"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/State"
title: "State"
qualifiedName: "langchain_core.decisions.types.State"
descriptionZh: "决策模型接受的顶层状态。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

决策模型接受的顶层状态。

状态可以是字符串、JSON 对象或 JSON 数组。LangChain 的 [`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage) 对象和消息序列可以位于顶层，也可以出现在对象或数组的任意嵌套位置。LangChain 标准媒体数据块（例如 `{"type": "image", "base64": ..., "mime_type": ...}`）可出现在状态的任意位置。各提供方会说明支持哪些媒体，以及如何发送其 API 无法直接接受的状态。

## 签名 {#signature}

~~~python
_StateValue: TypeAlias = (
    str
    | int
    | float
    | bool
    | BaseMessage
    | Sequence["_StateValue"]
    | Mapping[str, "_StateValue"]
    | None
)

State: TypeAlias = str | BaseMessage | Sequence[_StateValue] | Mapping[str, _StateValue]
~~~
