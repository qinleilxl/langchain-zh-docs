---
source: https://reference.langchain.com/python/langchain-core/messages/content/FileContentBlock/id
title: id
kind: attribute
descriptionZh: 当前内容块的唯一标识符。
qualifiedName: langchain_core.messages.content.FileContentBlock.id
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L770
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

当前内容块的唯一标识符。

用于跟踪和引用特定内容块，例如在流式传输时。

注意与 `file_id` 区分：`file_id` 指向存储系统中的外部文件。

其值可来自以下任一来源：

- 由提供商生成。
- 由 LangChain 在创建时生成，使用加上 `'lc_'` 前缀的 `UUID4`。

## 签名 {#signature}

```python
id: NotRequired[str]
```
