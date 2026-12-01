---
source: https://reference.langchain.com/python/langchain-core/tools/base/TOOL_MESSAGE_BLOCK_TYPES
title: TOOL_MESSAGE_BLOCK_TYPES
kind: attribute
descriptionZh: 运行时认可的工具消息结构化内容块类型。
qualifiedName: langchain_core.tools.base.TOOL_MESSAGE_BLOCK_TYPES
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L76
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具执行期间，只有 `type` 在这个集合中的字典才能作为结构化消息内容块。

## 签名 {#signature}

```python
TOOL_MESSAGE_BLOCK_TYPES = ('text', 'image_url', 'image', 'json', 'search_result', 'custom_tool_call_output', 'document', 'file')
```
