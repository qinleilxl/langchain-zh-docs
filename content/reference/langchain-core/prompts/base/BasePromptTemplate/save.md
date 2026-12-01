---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/save
title: save
kind: method
descriptionZh: 保存提示。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.save
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L381
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存提示。

## 签名 {#signature}

```python
def save(self, file_path: Path | str) -> None: ...
```

## 说明 {#description}

**示例：**

```python
prompt.save(file_path="path/prompt.yaml")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="file_path"></span>`file_path` | `Path \| str` | 是 | 保存提示的目标目录或文件路径。 |

## 已弃用 {#deprecated}

自 1.2.21 起弃用，将在 2.0.0 中移除。请改用 `langchain_core.load` 中的 `dumpd` 或 `dumps` 序列化提示，再用 `load` 或 `loads` 反序列化。

## 异常 {#raises}

- `ValueError`：模板包含预填变量，或目标文件后缀不是 `.json`、`.yaml` 或 `.yml`。
- `NotImplementedError`：模板未实现可保存的提示类型。
