---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model"
title: "create_model"
qualifiedName: "langchain_core.utils.pydantic.create_model"
descriptionZh: "根据字段定义创建 Pydantic 模型；新代码应改用 create_model_v2。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L484"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据字段定义创建 Pydantic 模型；新代码应改用 `create_model_v2`。

请使用 [`create_model_v2`](https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model_v2)。此兼容入口会把原有的 `__root__` 字段定义转换成新接口的 `root` 参数。

## 签名 {#signature}

~~~python
create_model(
    model_name: str,
    module_name: str | None = None,
    /,
    **field_definitions: Any,
) -> type[BaseModel]
~~~

## 参数 {#parameters}

- <span id="model_name"></span>`model_name`（`str`）：新模型类的名称。
- <span id="module_name"></span>`module_name`（`str | None`）：模型所在的模块名，可供 Pydantic 解析前向引用。默认值为 `None`。
- <span id="field_definitions"></span>`**field_definitions`（`Any`）：以关键字参数形式提供字段定义。省略时没有普通字段定义。

## 返回值 {#returns}

`type[BaseModel]`：新创建的 Pydantic 模型类。
