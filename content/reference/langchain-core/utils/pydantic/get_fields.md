---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/get_fields"
title: "get_fields"
qualifiedName: "langchain_core.utils.pydantic.get_fields"
descriptionZh: "获取 Pydantic 模型的字段名及相应的字段对象。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L330"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取 Pydantic 模型的字段名及相应的字段对象。

对于实例，先取它的类，再读取字段。v2 模型使用 `model_fields`，v1 兼容模型使用 `__fields__`。

## 签名 {#signature}

~~~python
get_fields(
    model: type[BaseModel | BaseModelV1] | BaseModel | BaseModelV1,
) -> dict[str, FieldInfoV2] | dict[str, ModelField]
~~~

## 参数 {#parameters}

- <span id="model"></span>`model`（`type[BaseModel | BaseModelV1] | BaseModel | BaseModelV1`）：Pydantic 模型类或模型实例。

## 返回值 {#returns}

`dict[str, FieldInfoV2] | dict[str, ModelField]`：以字段名为键、以字段对象为值的字典。

## 异常 {#raises}

输入不是 Pydantic 模型类或实例时，抛出 `TypeError`。
