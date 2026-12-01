---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/aupdate_cache
title: aupdate_cache
kind: function
descriptionZh: 更新缓存并获取 LLM 输出。
qualifiedName: langchain_core.language_models.llms.aupdate_cache
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L263
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

更新缓存并获取 LLM 输出。此为异步版本。

## 签名 {#signature}

```python
async def aupdate_cache(
    cache: BaseCache | bool | None,
    existing_prompts: dict[int, list[Generation]],
    llm_string: str,
    missing_prompt_idxs: list[int],
    new_results: LLMResult,
    prompts: list[str],
) -> dict[str, Any] | None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="cache"></span>`cache` | `BaseCache \| bool \| None` | 是 | 缓存对象。 |
| <span id="existing_prompts"></span>`existing_prompts` | `dict[int, list[Generation]]` | 是 | 已缓存的提示字典。 |
| <span id="llm_string"></span>`llm_string` | `str` | 是 | LLM 字符串。 |
| <span id="missing_prompt_idxs"></span>`missing_prompt_idxs` | `list[int]` | 是 | 未命中缓存的提示索引列表。 |
| <span id="new_results"></span>`new_results` | `LLMResult` | 是 | `LLMResult` 对象。 |
| <span id="prompts"></span>`prompts` | `list[str]` | 是 | 提示列表。 |

## 返回值 {#returns}

`dict[str, Any] | None`

LLM 输出。

## 异常 {#raises}

- `ValueError`：将 `cache` 设为 `True`，但未配置全局缓存。
