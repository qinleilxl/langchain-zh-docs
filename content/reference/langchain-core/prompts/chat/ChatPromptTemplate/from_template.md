---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/from_template
title: from_template
kind: method
descriptionZh: 从模板字符串创建聊天提示模板。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.from_template
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1106
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从模板字符串创建聊天提示模板。

创建仅含一条消息的聊天模板。这条消息视为由用户发出。

## 签名 {#signature}

```python
@classmethod
def from_template(cls, template: str, **kwargs: Any) -> ChatPromptTemplate: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给构造函数的关键字参数。 |

## 返回值 {#returns}

`ChatPromptTemplate`

此类的新实例。
