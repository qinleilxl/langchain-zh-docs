---
source: https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage/text
title: text
kind: property
descriptionZh: 以字符串形式获取消息的文本内容。
qualifiedName: langchain_core.messages.base.BaseMessage.text
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L262
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

以字符串形式获取消息的文本内容。

既可通过属性（`message.text`）访问，也可作为方法（`message.text()`）调用。

同时支持字符串和列表内容（例如内容块列表）。只提取 `type: 'text'` 的块，忽略其他类型的块。

**已弃用**

从 `langchain-core` 1.0.0 起，已弃用方法写法 `.text()`，请改用属性 `.text`。该方法将在 2.0.0 中移除。

## 签名 {#signature}

```python
text: TextAccessor
```

## 返回值 {#returns}

`TextAccessor`

消息的文本内容。
