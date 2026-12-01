---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/model_validate"
title: "model_validate"
qualifiedName: "langchain_core.utils.pydantic.model_validate"
descriptionZh: "使用 Pydantic 模型类校验对象，兼容 v1 和 v2 模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L372"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

使用 Pydantic 模型类校验对象，兼容 v1 和 v2 模型。

对 v1 模型调用 `parse_obj()`，对 v2 模型调用 `model_validate()`。持有 [`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel) 的调用方无需自行判断版本。

## 签名 {#signature}

~~~python
model_validate(model: TypeBaseModel, obj: Any) -> PydanticBaseModel
~~~

## 参数 {#parameters}

- <span id="model"></span>`model`（`TypeBaseModel`）：用于校验的 Pydantic 模型类。
- <span id="obj"></span>`obj`（`Any`）：待校验的对象。

## 返回值 {#returns}

`PydanticBaseModel`：校验后的模型实例。

## 异常 {#raises}

输入不是 Pydantic 模型类时抛出 `TypeError`。 数据未通过校验时，底层 Pydantic 方法会报告验证错误。
