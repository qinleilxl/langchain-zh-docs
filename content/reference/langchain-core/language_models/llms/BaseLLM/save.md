---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/save
title: save
kind: method
descriptionZh: 保存此 LLM。
qualifiedName: langchain_core.language_models.llms.BaseLLM.save
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L1404
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

保存此 LLM。

## 签名 {#signature}

```python
def save(self, file_path: Path | str) -> None: ...
```

## 说明 {#description}

**示例：**

```python
llm.save(file_path="path/llm.yaml")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="file_path"></span>`file_path` | `Path \| str` | 是 | 保存 LLM 的目标文件路径。 |

## 异常 {#raises}

- `ValueError`：文件路径既不是字符串，也不是 `Path` 对象。
