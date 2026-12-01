---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/from_messages
title: from_messages
kind: method
descriptionZh: 用多种格式的消息创建聊天提示模板。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.from_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1124
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用多种格式的消息创建聊天提示模板。

## 签名 {#signature}

```python
@classmethod
def from_messages(
    cls,
    messages: Sequence[MessageLikeRepresentation],
    template_format: PromptTemplateFormat='f-string',
) -> ChatPromptTemplate: ...
```

## 说明 {#description}

**参数**：`messages` 为消息表示的序列。

消息可采用以下表示形式：

1. `BaseMessagePromptTemplate`
2. `BaseMessage`
3. `(消息类型, 模板)` 二元组，例如 `('human', '{user_input}')`。
4. `(消息类, 模板)` 二元组。
5. 字符串，作为 `('human', template)` 的简写，例如 `'{user_input}'`。

`template_format`：模板格式。

## 返回值 {#returns}

`ChatPromptTemplate`

一个聊天提示模板。

## 示例 {#examples}

用消息模板列表创建。

```python
template = ChatPromptTemplate.from_messages(
    [
        ("human", "Hello, how are you?"),
        ("ai", "I'm doing well, thanks!"),
        ("human", "That's good to hear."),
    ]
)
```

混用消息对象和模板创建。

```python
template = ChatPromptTemplate.from_messages(
    [
        SystemMessage(content="hello"),
        ("human", "Hello, how are you?"),
    ]
)
```
