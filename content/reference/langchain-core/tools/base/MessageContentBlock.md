---
source: https://reference.langchain.com/python/langchain-core/tools/base/MessageContentBlock
title: MessageContentBlock
kind: alias
descriptionZh: 可用纯文本或字典表示的单个消息内容块。
qualifiedName: langchain_core.tools.base.MessageContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L383
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

单个消息内容块，可以是纯文本或结构化块。

运行时，只有当字典的 `type` 键取值属于 `TOOL_MESSAGE_BLOCK_TYPES` 时，该内容块才有效（参见 `_is_message_content_block`）。由于不同提供商的内容块格式各异，静态类型有意保持宽泛。

## 签名 {#signature}

```python
MessageContentBlock = str | dict[str, Any]
```
