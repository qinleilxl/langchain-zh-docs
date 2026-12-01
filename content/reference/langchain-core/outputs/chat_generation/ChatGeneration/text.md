---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration/text"
title: "text"
qualifiedName: "langchain_core.outputs.chat_generation.ChatGeneration.text"
descriptionZh: "模型输出消息中的文本。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_generation.py#L31"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型输出消息中的文本。

> **警告：** 不要直接设置此字段。模型校验会调用 `set_text()`，根据 `message` 的内容写入文本。

## 签名 {#signature}

~~~python
text: str = ""
~~~
