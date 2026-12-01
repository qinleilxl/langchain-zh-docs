---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/content_blocks
title: content_blocks
kind: property
descriptionZh: 返回从消息中提取的带类型的标准 `ContentBlock` 字典。
qualifiedName: langchain_core.messages.ai.AIMessage.content_blocks
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L243
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回从消息中提取的带类型的标准 `ContentBlock` 字典。

如果消息标明了已知的模型提供商，优先使用该提供商专用的转换器，再回退到尽可能解析的方式。详情见 `BaseMessage` 上的同名属性。

## 签名 {#signature}

```python
content_blocks: list[types.ContentBlock]
```
