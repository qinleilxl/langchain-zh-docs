---
source: https://reference.langchain.com/python/langchain-core/prompts/loading/load_prompt
title: load_prompt
kind: function
descriptionZh: 从本地文件加载提示；此入口以前也支持旧版 LangChainHub。
qualifiedName: langchain_core.prompts.loading.load_prompt
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/loading.py#L211
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从本地文件加载提示；此入口以前也支持旧版 LangChainHub。

## 签名 {#signature}

```python
def load_prompt(
    path: str | Path,
    encoding: str | None=None,
    *,
    allow_dangerous_paths: bool=False,
) -> BasePromptTemplate[str]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="path"></span>`path` | `str \| Path` | 是 | 提示文件的路径。 |
| <span id="encoding"></span>`encoding` | `str \| None` | 否 | 文件编码。 默认值：`None`。 |
| <span id="allow_dangerous_paths"></span>`allow_dangerous_paths` | `bool` | 否 | 为 `False`（默认值）时，会验证加载的配置中引用的文件路径（例如 `template_path`、`examples` 和 `example_prompt_path`），并拒绝绝对路径和包含目录穿越片段 `..` 的路径。只有信任该配置的来源时，才应设为 `True`。 默认值：`False`。 |

## 返回值 {#returns}

`BasePromptTemplate[str]`

一个 `PromptTemplate` 对象。

## 已弃用 {#deprecated}

自 1.2.21 起弃用，将在 2.0.0 中移除。请改用 `langchain_core.load` 中的 `dumpd` 或 `dumps` 序列化提示，再用 `load` 或 `loads` 反序列化。

## 异常 {#raises}

- `RuntimeError`：传入旧版 GitHub LangChain Hub 的 `lc://` 路径。本版本只读取本地文件，请使用 [LangChain Hub](https://smith.langchain.com/hub) 的现行接口访问在线提示。
- `ValueError`：文件后缀不是 `.json`、`.yaml` 或 `.yml`，或配置违反加载限制。
