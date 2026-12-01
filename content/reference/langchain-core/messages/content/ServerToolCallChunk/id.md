---
source: https://reference.langchain.com/python/langchain-core/messages/content/ServerToolCallChunk/id
title: id
kind: attribute
descriptionZh: 当前服务端工具调用分块的唯一标识符。
qualifiedName: langchain_core.messages.content.ServerToolCallChunk.id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L409
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

当前服务端工具调用分块的唯一标识符。

其值可来自以下任一来源：

- 由提供商生成。
- 由 LangChain 在创建时生成，使用加上 `'lc_'` 前缀的 `UUID4`。

## 签名 {#signature}

```python
id: NotRequired[str]
```
