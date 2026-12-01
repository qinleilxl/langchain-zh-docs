---
source: https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/file_id
title: file_id
kind: attribute
descriptionZh: 对外部文件存储系统中文件的引用。
qualifiedName: langchain_core.messages.content.FileContentBlock.file_id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L784
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

对外部文件存储系统中文件的引用。

例如 OpenAI Files API 或其他云存储提供商返回的文件 ID。它与 `id` 不同，后者标识内容块本身。

## 签名 {#signature}

```python
file_id: NotRequired[str]
```
