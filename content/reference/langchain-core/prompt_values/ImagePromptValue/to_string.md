---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ImagePromptValue/to_string"
title: "to_string"
qualifiedName: "langchain_core.prompt_values.ImagePromptValue.to_string"
descriptionZh: "以字符串形式返回提示中的图像 URL。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L143"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以字符串形式返回提示中的图像 URL。

读取 `image_url` 字典的 `url` 键。

## 签名 {#signature}

~~~python
def to_string(self) -> str:
~~~

## 返回值 {#returns}

`str`：图像的 URL 或 base64 编码数据；没有 `url` 键时返回空字符串。
