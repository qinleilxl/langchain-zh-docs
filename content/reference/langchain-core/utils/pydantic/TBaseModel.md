---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/TBaseModel"
title: "TBaseModel"
qualifiedName: "langchain_core.utils.pydantic.TBaseModel"
descriptionZh: "以 PydanticBaseModel 为上界的类型变量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L76"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以 `PydanticBaseModel` 为上界的类型变量。

类型变量可以绑定到符合 [`PydanticBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/PydanticBaseModel) 的具体模型类型。这样的注解能在输入和输出之间保留其具体模型类型。

## 签名 {#signature}

~~~python
TBaseModel = TypeVar("TBaseModel", bound=PydanticBaseModel)
~~~
