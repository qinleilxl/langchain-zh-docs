---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/prompt_values/ImageURL/detail"
title: "detail"
qualifiedName: "langchain_core.prompt_values.ImageURL.detail"
descriptionZh: "图像的细节级别。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompt_values.py#L124"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

图像的细节级别。

`ImageURL` 的可选键。未指定时，下游 API 默认使用 `"auto"`。更高的细节级别消耗更多 token，但有助于模型更准确地理解图像。

## 签名 {#signature}

~~~python
detail: Literal["auto", "low", "high"]
~~~
