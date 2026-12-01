---
source: https://reference.langchain.com/python/langchain-core/prompts/loading/load_prompt_from_config
title: load_prompt_from_config
kind: function
descriptionZh: 从配置字典加载提示。
qualifiedName: langchain_core.prompts.loading.load_prompt_from_config
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/loading.py#L49
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从配置字典加载提示。

## 签名 {#signature}

```python
def load_prompt_from_config(
    config: dict[str, Any],
    *,
    allow_dangerous_paths: bool=False,
) -> BasePromptTemplate[str]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="config"></span>`config` | `dict[str, Any]` | 是 | 包含提示配置的字典。 |
| <span id="allow_dangerous_paths"></span>`allow_dangerous_paths` | `bool` | 否 | 为 `False`（默认值）时，会验证配置中的文件路径（例如 `template_path`、`examples` 和 `example_prompt_path`），并拒绝绝对路径和包含目录穿越片段 `..` 的路径。只有信任该配置的来源时，才应设为 `True`。 默认值：`False`。 |

## 返回值 {#returns}

`BasePromptTemplate[str]`

一个 `PromptTemplate` 对象。

## 已弃用 {#deprecated}

自 1.2.21 起弃用，将在 2.0.0 中移除。请改用 `langchain_core.load` 中的 `dumpd` 或 `dumps` 序列化提示，再用 `load` 或 `loads` 反序列化。

## 异常 {#raises}

- `ValueError`：不支持配置指定的提示类型。

会从传入的字典中移除 `_type` 并据此选择加载函数；缺少该键时使用 `prompt` 并记录警告。加载过程也可能改动字典中的其他键。如需保留原始配置，应传入副本。
