---
source: https://reference.langchain.com/python/langchain-core/messages/block_translators/openai/convert_to_openai_data_block
title: convert_to_openai_data_block
kind: function
descriptionZh: 将标准数据内容块转换为 OpenAI API 要求的格式。
qualifiedName: langchain_core.messages.block_translators.openai.convert_to_openai_data_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/block_translators/openai.py#L58
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将标准数据内容块转换为 OpenAI API 要求的格式。

这里的“标准数据内容块”既包括旧版 LangChain v0 的内容块（`URLContentBlock`、`Base64ContentBlock`、`IDContentBlock`），也包括新版内容块。

## 签名 {#signature}

```python
def convert_to_openai_data_block(
    block: dict[str, Any],
    api: Literal['chat/completions', 'responses']='chat/completions',
) -> dict[str, Any]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="block"></span>`block` | `dict[str, Any]` | 是 | 要转换的数据内容块。 |
| <span id="api"></span>`api` | `Literal['chat/completions', 'responses']` | 否 | 目标 OpenAI API，为 `"chat/completions"` 或 `"responses"`。 默认值：`'chat/completions'`。 |

## 返回值 {#returns}

`dict[str, Any]`

转换为目标格式后的内容块。

## 异常 {#raises}

- `ValueError`：缺少必需的键、为 Chat Completions API 使用了文件 URL，或遇到不受支持的内容块类型。
