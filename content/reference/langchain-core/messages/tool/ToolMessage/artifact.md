---
source: https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage/artifact
title: artifact
kind: attribute
descriptionZh: 工具运行时产出的附加数据，不会发给模型。
qualifiedName: langchain_core.messages.tool.ToolMessage.artifact
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L73
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具运行时产出的附加数据，不会发给模型。

只有该数据与消息内容不同时才应设置此字段。例如，消息仅传递完整工具输出的一部分，而其他代码需要访问完整输出。

## 签名 {#signature}

```python
artifact: Any = None
```
