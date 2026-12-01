---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/get_pydantic_field_names"
title: "get_pydantic_field_names"
qualifiedName: "langchain_core.utils.utils.get_pydantic_field_names"
descriptionZh: "获取 Pydantic 模型类的字段名及字段别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L193"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取 Pydantic 模型类的字段名及字段别名。

同时支持 Pydantic v1 兼容模型和 v2 模型。字段的普通名称都会加入集合；如果声明了字段别名，也将别名加入。非必填字段同样包含在结果里。

## 签名 {#signature}

~~~python
get_pydantic_field_names(pydantic_cls: Any) -> set[str]
~~~

## 参数 {#parameters}

- <span id="pydantic_cls"></span>`pydantic_cls`（`Any`）：Pydantic 模型类。

## 返回值 {#returns}

`set[str]`：字段名称和别名的集合。
