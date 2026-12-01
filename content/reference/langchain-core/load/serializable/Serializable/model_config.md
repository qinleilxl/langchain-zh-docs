---
title: "model_config"
kind: "attribute"
descriptionZh: "基类使用的 Pydantic 模型配置。"
qualifiedName: "langchain_core.load.serializable.Serializable.model_config"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L216"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

基类使用的 Pydantic 模型配置。

基类将 `extra` 设为 `'ignore'`，会忽略未在模型中声明的额外字段。

## 签名 {#signature}

~~~python
model_config = ConfigDict(
    extra="ignore",
)
~~~
