---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/openai/convert_to_openai_image_block
title: convert_to_openai_image_block
kind: function
descriptionZh: 将 `ImageContentBlock` 转换为 OpenAI Chat Completions 所要求的格式。
qualifiedName: langchain_core.messages.block_translators.openai.convert_to_openai_image_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/openai.py#L22
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 `ImageContentBlock` 转换为 OpenAI Chat Completions 所要求的格式。

## 签名 {#signature}

```python
def convert_to_openai_image_block(block: dict[str, Any]) -> dict[str, Any]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="block"></span>`block` | `dict[str, Any]` | 是 | 要转换的图像内容块。 |

## 返回值 {#returns}

`dict[str, Any]`

转换为目标格式后的图像内容块。

## 异常 {#raises}

- `ValueError`：缺少必需的键，或遇到不受支持的图像来源类型。
