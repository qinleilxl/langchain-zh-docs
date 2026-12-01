---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Choice/model_config"
title: "model_config"
qualifiedName: "langchain_core.decisions.types.Choice.model_config"
descriptionZh: "Pydantic 模型配置，禁止传入未定义字段。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L144"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

Pydantic 模型配置，禁止传入未定义字段。

## 签名 {#signature}

~~~python
model_config = ConfigDict(extra="forbid")
~~~
