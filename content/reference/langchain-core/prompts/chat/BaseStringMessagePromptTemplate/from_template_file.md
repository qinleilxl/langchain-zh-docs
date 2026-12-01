---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/from_template_file
title: from_template_file
kind: method
descriptionZh: 从模板文件创建此类的实例。
qualifiedName: langchain_core.prompts.chat.BaseStringMessagePromptTemplate.from_template_file
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L268
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从模板文件创建此类的实例。

## 签名 {#signature}

```python
@classmethod
def from_template_file(cls, template_file: str | Path, **kwargs: Any) -> Self: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template_file"></span>`template_file` | `str \| Path` | 是 | 模板文件的路径。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给构造函数的关键字参数。 |

## 返回值 {#returns}

`Self`

此类的新实例。
