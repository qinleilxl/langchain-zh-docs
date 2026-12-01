---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/register_translator
title: register_translator
kind: function
descriptionZh: 在 `PROVIDER_TRANSLATORS` 中注册指定提供商的内容转换器。
qualifiedName: langchain_core.messages.block_translators.register_translator
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/__init__.py#L39
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

在 `PROVIDER_TRANSLATORS` 中注册指定提供商的内容转换器。

## 签名 {#signature}

```python
def register_translator(
    provider: str,
    translate_content: Callable[[AIMessage], list[types.ContentBlock]],
    translate_content_chunk: Callable[[AIMessageChunk], list[types.ContentBlock]],
) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="provider"></span>`provider` | `str` | 是 | 模型提供商的名称，例如 `'openai'` 或 `'anthropic'`。 |
| <span id="translate_content"></span>`translate_content` | `Callable[[AIMessage], list[types.ContentBlock]]` | 是 | 用于转换 `AIMessage` 内容的函数。 |
| <span id="translate_content_chunk"></span>`translate_content_chunk` | `Callable[[AIMessageChunk], list[types.ContentBlock]]` | 是 | 用于转换 `AIMessageChunk` 内容的函数。 |
