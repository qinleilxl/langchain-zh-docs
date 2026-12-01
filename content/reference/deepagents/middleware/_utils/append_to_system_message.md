---
source: https://reference.langchain.com/python/deepagents/middleware/_utils/append_to_system_message
title: append_to_system_message
kind: function
descriptionZh: 在系统消息末尾追加文本。
qualifiedName: deepagents.middleware._utils.append_to_system_message
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_utils.py#L14
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在系统消息末尾追加文本。

## 签名 {#signature}

```python
append_to_system_message(
    system_message: SystemMessage | None,
    text: str,
) -> SystemMessage
```

## 参数 {#parameters}

- `system_message`：现有的系统消息。没有消息时传入 `None`。
- `text`：要追加的文本。如果已有内容块，新文本块以两个换行符开头。

## 返回值 {#returns}

追加文本后的新 `SystemMessage`，不修改原消息。
