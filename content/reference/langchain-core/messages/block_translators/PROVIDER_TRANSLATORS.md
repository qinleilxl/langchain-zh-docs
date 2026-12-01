---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/PROVIDER_TRANSLATORS
title: PROVIDER_TRANSLATORS
kind: attribute
descriptionZh: 将模型提供商名称映射到相应的转换函数。
qualifiedName: langchain_core.messages.block_translators.PROVIDER_TRANSLATORS
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/__init__.py#L24
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将模型提供商名称映射到相应的转换函数。

此字典以提供商名称（例如 `'openai'`、`'anthropic'`）为键，对应的值是含有以下两个键的字典：
- `'translate_content'`：转换 `AIMessage` 内容的函数。
- `'translate_content_chunk'`：转换 `AIMessageChunk` 内容的函数。

读取 `AIMessage` 或 `AIMessageChunk` 的 `content_blocks` 时，如果已在 `response_metadata` 中设置 `model_provider`，则使用对应的转换函数将内容解析为内容块。否则，使用 `BaseMessage` 的实现尽可能解析。

## 签名 {#signature}

```python
PROVIDER_TRANSLATORS: dict[str, dict[str, Callable[..., list[types.ContentBlock]]]] = {}
```
