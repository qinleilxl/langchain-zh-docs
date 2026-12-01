---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/is_basemodel_subclass"
title: "is_basemodel_subclass"
qualifiedName: "langchain_core.utils.pydantic.is_basemodel_subclass"
descriptionZh: "判断指定的类是否继承自 Pydantic v2 或 v1 兼容层的 BaseModel。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L97"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断指定的类是否继承自 Pydantic v2 或 v1 兼容层的 `BaseModel`。

识别 Pydantic 2.x 中的 `pydantic.BaseModel` 和 `pydantic.v1.BaseModel` 两种基类。

## 签名 {#signature}

~~~python
is_basemodel_subclass(cls: type) -> bool
~~~

## 参数 {#parameters}

- `cls`：要检查的类。

## 返回值 {#returns}

`bool`：传入的是上述任一基类或其子类时返回 `True`。如果传入的是普通对象或泛型别名（例如 `list[int]`），则返回 `False`。
