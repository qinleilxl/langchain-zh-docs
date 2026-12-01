---
source: https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/from_file
title: from_file
kind: method
descriptionZh: 从文件加载提示。
qualifiedName: langchain_core.prompts.prompt.PromptTemplate.from_file
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/prompt.py#L235
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从文件加载提示。

## 签名 {#signature}

```python
@classmethod
def from_file(
    cls,
    template_file: str | Path,
    encoding: str | None=None,
    **kwargs: Any,
) -> PromptTemplate: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template_file"></span>`template_file` | `str \| Path` | 是 | 包含提示模板的文件路径。 |
| <span id="encoding"></span>`encoding` | `str \| None` | 否 | 打开模板文件时使用的编码。未提供时，使用操作系统的默认编码。 默认值：`None`。 |

## 返回值 {#returns}

`PromptTemplate`

从文件加载的提示。
