---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/create_model_v2"
title: "create_model_v2"
qualifiedName: "langchain_core.utils.pydantic.create_model_v2"
descriptionZh: "根据给定的字段定义创建 Pydantic 模型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L557"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据给定的字段定义创建 Pydantic 模型。

**内部 API：** 请勿在 LangChain 软件包之外使用。此接口随时可能变更。当前版本只在创建根模型时读取 `module_name`。

## 签名 {#signature}

~~~python
create_model_v2(
    model_name: str,
    *,
    module_name: str | None = None,
    field_definitions: dict[str, Any] | None = None,
    root: Any | None = None,
) -> type[BaseModel]
~~~

## 参数 {#parameters}

- <span id="model_name"></span>`model_name`（`str`）：新模型类的名称。
- <span id="module_name"></span>`module_name`（`str | None`）：模型所在的模块名，可供 Pydantic 解析前向引用。默认值为 `None`。
- <span id="field_definitions"></span>`field_definitions`（`dict[str, Any] | None`）：模型的字段定义字典，默认值为 `None`。
- <span id="root"></span>`root`（`Any | None`）：`RootModel` 的根类型；也可传入包含根类型和默认值的二元组。默认值为 `None`。

## 返回值 {#returns}

`type[BaseModel]`：新创建的 Pydantic 模型类。

## 异常 {#raises}

同时指定根定义和非空的普通字段定义时，抛出 `NotImplementedError`。
