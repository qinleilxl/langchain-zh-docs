---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/build_extra_kwargs"
title: "build_extra_kwargs"
qualifiedName: "langchain_core.utils.utils.build_extra_kwargs"
descriptionZh: "将额外模型参数归集到同一个关键字参数字典中。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L262"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将额外模型参数归集到同一个关键字参数字典中。

**不要在新代码中使用。** 此函数仅为向后兼容而保留；LangChain 内部改用 `_build_model_kwargs`。转换会修改传入的字典，将模型未声明的参数移至 `extra_kwargs` 并发出警告。

## 签名 {#signature}

~~~python
build_extra_kwargs(
    extra_kwargs: dict[str, Any],
    values: dict[str, Any],
    all_required_field_names: set[str],
) -> dict[str, Any]
~~~

## 参数 {#parameters}

- <span id="extra_kwargs"></span>`extra_kwargs`（`dict[str, Any]`）：用户已提供的额外关键字参数。
- <span id="values"></span>`values`（`dict[str, Any]`）：用户直接提供的参数。
- <span id="all_required_field_names"></span>`all_required_field_names`（`set[str]`）：Pydantic 模型识别的字段名集合。

## 返回值 {#returns}

`dict[str, Any]`：修改后的 `extra_kwargs`。

## 异常 {#raises}

同一字段在两个输入字典中重复提供，或在 `extra_kwargs` 中提供应显式传入的模型字段时，抛出 `ValueError`。
