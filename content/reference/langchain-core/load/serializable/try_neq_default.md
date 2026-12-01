---
title: "try_neq_default"
kind: "function"
descriptionZh: "判断模型字段值是否与默认值不同。"
qualifiedName: "langchain_core.load.serializable.try_neq_default"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/try_neq_default"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断模型字段值是否与默认值不同。

从 Pydantic 模型读取字段定义；比较结果不是布尔值时，会尝试其他比较方式。

## 签名 {#signature}

~~~python
def try_neq_default(value: Any, key: str, model: BaseModel) -> bool
~~~

## 参数 {#parameters}

- <span id="value"></span>`value: Any`：要比较的值。
- <span id="key"></span>`key: str`：模型字段名称。
- <span id="model"></span>`model: BaseModel`：字段所属的 Pydantic 模型实例。

## 返回值 {#returns}

`bool`：该值是否不同于字段默认值。
