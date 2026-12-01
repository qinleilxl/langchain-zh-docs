---
source: https://reference.langchain.com/python/langchain-core/prompts/base/format_document
title: format_document
kind: function
descriptionZh: 用提示模板将文档格式化为字符串。
qualifiedName: langchain_core.prompts.base.format_document
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L452
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用提示模板将文档格式化为字符串。

先从文档的两处提取信息：

1. `page_content`：把 `document.page_content` 赋给名为 `page_content` 的变量。
2. `metadata`：读取 `document.metadata` 并按原来的键名赋给对应的变量。

将这些变量传给 `prompt`，生成格式化后的字符串。

## 签名 {#signature}

```python
def format_document(doc: Document, prompt: BasePromptTemplate[str]) -> str: ...
```

## 说明 {#description}

**示例：**

```python
from langchain_core.documents import Document
from langchain_core.prompts import PromptTemplate

doc = Document(page_content="This is a joke", metadata={"page": "1"})
prompt = PromptTemplate.from_template("Page {page}: {page_content}")
format_document(doc, prompt)
# -> "Page 1: This is a joke"
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="doc"></span>`doc` | `Document` | 是 | `Document` 对象。用其 `page_content` 和 `metadata` 生成最终字符串。 |
| <span id="prompt"></span>`prompt` | `BasePromptTemplate[str]` | 是 | `BasePromptTemplate` 对象。用它将 `page_content` 和 `metadata` 格式化为最终字符串。 |

## 返回值 {#returns}

`str`

格式化后的文档字符串。
