---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/aget_prompts
title: aget_prompts
kind: function
descriptionZh: 获取已缓存的提示。
qualifiedName: langchain_core.language_models.llms.aget_prompts
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L195
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取已缓存的提示。此为异步版本。

## 签名 {#signature}

```python
async def aget_prompts(
    params: dict[str, Any],
    prompts: list[str],
    cache: BaseCache | bool | None=None,
) -> tuple[dict[int, list[Generation]], str, list[int], list[str]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="params"></span>`params` | `dict[str, Any]` | 是 | 参数字典。 |
| <span id="prompts"></span>`prompts` | `list[str]` | 是 | 提示列表。 |
| <span id="cache"></span>`cache` | `BaseCache \| bool \| None` | 否 | 缓存对象。 默认值：`None`。 |

## 返回值 {#returns}

`tuple[dict[int, list[Generation]], str, list[int], list[str]]`

一个元组，依次包含已缓存的提示、`llm_string`、未命中缓存的提示索引及未命中缓存的提示。

## 异常 {#raises}

- `ValueError`：将 `cache` 设为 `True`，但未配置全局缓存。
