---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/bedrock_converse/translate_content_chunk
title: translate_content_chunk
kind: function
descriptionZh: 从包含 Bedrock Converse 格式内容的分块中提取标准内容块。
qualifiedName: langchain_core.messages.block_translators.bedrock_converse.translate_content_chunk
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/bedrock_converse.py#L309
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从包含 Bedrock Converse 格式内容的分块中提取标准内容块。

## 签名 {#signature}

```python
def translate_content_chunk(message: AIMessageChunk) -> list[types.ContentBlock]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `AIMessageChunk` | 是 | 要转换内容的消息分块。 |

## 返回值 {#returns}

`list[types.ContentBlock]`

转换得到的标准内容块列表。
