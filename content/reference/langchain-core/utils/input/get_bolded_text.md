---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/input/get_bolded_text"
title: "get_bolded_text"
qualifiedName: "langchain_core.utils.input.get_bolded_text"
descriptionZh: "在文本两侧加上启用和关闭粗体样式的 ANSI 转义序列。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/input.py#L52"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在文本两侧加上启用和关闭粗体样式的 ANSI 转义序列。

## 签名 {#signature}

~~~python
get_bolded_text(text: str) -> str
~~~

## 参数 {#parameters}

- <span id="text"></span>`text`（`str`）：要以粗体呈现的文本。

## 返回值 {#returns}

`str`：含 ANSI 粗体启用和样式重置序列的文本。
