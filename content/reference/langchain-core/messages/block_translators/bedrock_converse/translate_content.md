---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/bedrock_converse/translate_content
title: translate_content
kind: function
descriptionZh: 从包含 Bedrock Converse 格式内容的消息中提取标准内容块。
qualifiedName: langchain_core.messages.block_translators.bedrock_converse.translate_content
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/bedrock_converse.py#L297
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从包含 Bedrock Converse 格式内容的消息中提取标准内容块。

## 签名 {#signature}

```python
def translate_content(message: AIMessage) -> list[types.ContentBlock]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `AIMessage` | 是 | 要转换内容的消息。 |

## 返回值 {#returns}

`list[types.ContentBlock]`

转换得到的标准内容块列表。
