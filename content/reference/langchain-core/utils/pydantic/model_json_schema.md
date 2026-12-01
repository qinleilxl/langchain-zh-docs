---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/model_json_schema"
title: "model_json_schema"
qualifiedName: "langchain_core.utils.pydantic.model_json_schema"
descriptionZh: "返回 Pydantic 模型类的 JSON Schema，兼容 v1 和 v2 模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L351"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回 Pydantic 模型类的 JSON Schema，兼容 v1 和 v2 模型。

对 v1 模型调用 `schema()`，对 v2 模型调用 `model_json_schema()`。持有 [`TypeBaseModel`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel) 的调用方无需自行判断版本。

## 签名 {#signature}

~~~python
model_json_schema(model: TypeBaseModel) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="model"></span>`model`（`TypeBaseModel`）：Pydantic 模型类。

## 返回值 {#returns}

`dict[str, Any]`：该模型类的 JSON Schema。

## 异常 {#raises}

输入不是 Pydantic 模型类时抛出 `TypeError`。
