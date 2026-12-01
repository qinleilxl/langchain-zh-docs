---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/partial
title: partial
kind: method
descriptionZh: 获取已预填部分输入变量的新 `ChatPromptTemplate`。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.partial
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1231
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取已预填部分输入变量的新 `ChatPromptTemplate`。

## 签名 {#signature}

```python
def partial(self, **kwargs: Any) -> ChatPromptTemplate: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.prompts import ChatPromptTemplate

template = ChatPromptTemplate.from_messages(
    [
        ("system", "You are an AI assistant named {name}."),
        ("human", "Hi I'm {user}"),
        ("ai", "Hi there, {user}, I'm {name}."),
        ("human", "{input}"),
    ]
)
template2 = template.partial(user="Lucy", name="R2D2")

template2.format_messages(input="hello")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于填入模板变量的关键字参数，应是输入变量的子集。 |

## 返回值 {#returns}

`ChatPromptTemplate`

新的 `ChatPromptTemplate`。
