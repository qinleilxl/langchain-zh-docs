---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_instance"
title: "is_basemodel_instance"
qualifiedName: "langchain_core.utils.pydantic.is_basemodel_instance"
descriptionZh: "判断对象是否是 Pydantic v2 模型或 v1 兼容模型的实例。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L115"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断对象是否是 Pydantic v2 模型或 v1 兼容模型的实例。

兼容 Pydantic 2.x 中的 `pydantic.BaseModel` 以及 `pydantic.v1.BaseModel`。

## 签名 {#signature}

~~~python
is_basemodel_instance(obj: Any) -> bool
~~~

## 参数 {#parameters}

- `obj`：要检查的对象。

## 返回值 {#returns}

`bool`：是上述任一模型类的实例时返回 `True`，否则返回 `False`。
