---
source: https://reference.langchain.com/python/langchain-core/language_models/_utils/is_openai_data_block
title: is_openai_data_block
kind: function
descriptionZh: 检查内容块是否包含 OpenAI Chat Completions 格式的多模态数据。
qualifiedName: langchain_core.language_models._utils.is_openai_data_block
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_utils.py#L33
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查内容块是否包含 OpenAI Chat Completions 格式的多模态数据。

同时支持内嵌数据格式块和 ID 格式块，例如 `'file_data'` 和 `'file_id'`。

只要必填键存在且有效，其他键会被忽略，不影响判断结果。

## 签名 {#signature}

```python
def is_openai_data_block(
    block: dict[str, Any],
    filter_: Literal['image', 'audio', 'file'] | None=None,
) -> bool: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="block"></span>`block` | `dict[str, Any]` | 是 | 要检查的内容块。 |
| <span id="filter_"></span>`filter_` | `Literal['image', 'audio', 'file'] \| None` | 否 | 指定时，仅匹配该类型：`"image"` 匹配 `image_url` 块；`"audio"` 匹配 `input_audio` 块；`"file"` 匹配 `file` 块。设为 `None` 时，匹配任意有效的 OpenAI 数据块。如果数据类型有效但与 `filter_` 不同，仍会返回 `False`。 默认值：`None`。 |

## 返回值 {#returns}

`bool`

若内容块是有效的 OpenAI 数据块且匹配 `filter_`，则返回 `True`。
