---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/PydanticBaseModel"
title: "PydanticBaseModel"
qualifiedName: "langchain_core.utils.pydantic.PydanticBaseModel"
descriptionZh: "表示两类 Pydantic 模型实例的联合类型：v2 模型和 v1 兼容模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L73"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示两类 Pydantic 模型实例的联合类型：v2 模型和 v1 兼容模型。

其中的 `BaseModelV1` 是 `pydantic.v1.BaseModel`。若类型注解需要接受模型类本身，可用 [`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)。

## 签名 {#signature}

~~~python
PydanticBaseModel = BaseModel | BaseModelV1
~~~
