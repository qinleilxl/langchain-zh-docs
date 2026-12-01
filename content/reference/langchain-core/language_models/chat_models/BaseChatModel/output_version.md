---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/output_version
title: output_version
kind: attribute
descriptionZh: 存入消息内容的 `AIMessage` 输出格式版本。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.output_version
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L396
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

存入消息内容的 `AIMessage` 输出格式版本。

`AIMessage.content_blocks` 会延迟解析 `content`，将其转换成标准格式。此选项还可让消息内容本身以标准格式存储，例如用于序列化。

支持的值：

- `'v0'`：在 content 中存储供应商特有的格式，可通过 `content_blocks` 延迟解析。
- `'v1'`：在 content 中存储与 `content_blocks` 一致的标准格式。

合作伙伴软件包（例如 [`langchain-openai`](https://pypi.org/project/langchain-openai)）也可以使用此字段兼容旧版本地推出新的内容格式。

**在 `langchain-core` 1.0.0 中新增**

## 签名 {#signature}

```python
output_version: str | None = Field(default_factory=from_env('LC_OUTPUT_VERSION', default=None))
```
