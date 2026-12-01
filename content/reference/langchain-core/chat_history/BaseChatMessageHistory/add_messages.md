---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/chat_history/BaseChatMessageHistory/add_messages"
title: "add_messages"
qualifiedName: "langchain_core.chat_history.BaseChatMessageHistory.add_messages"
descriptionZh: "批量添加聊天消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/chat_history.py#L182"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

批量添加聊天消息。

为兼容只实现了 `add_message()` 的旧子类，默认实现会按给定顺序逐条调用该方法。实现方宜覆盖此方法并一次提交整批消息，以减少与持久层之间的往返。

## 签名 {#signature}

~~~python
def add_messages(self, messages: Sequence[BaseMessage]) -> None:
    ...
~~~

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[BaseMessage]` | 是 | 按顺序写入的一组 `BaseMessage` 对象。 |

## 返回值 {#returns}

`None`。

## 相关文档 {#related-docs}

- [评估复杂 Agent](https://docs.langchain.com/langsmith/evaluate-complex-agent)
- [评估图](https://docs.langchain.com/langsmith/evaluate-graph)
- [Langfuse 集成](https://docs.langchain.com/oss/python/integrations/providers/langfuse)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
