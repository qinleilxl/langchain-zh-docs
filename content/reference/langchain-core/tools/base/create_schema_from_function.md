---
source: https://reference.langchain.com/python/langchain-core/tools/base/create_schema_from_function
title: create_schema_from_function
kind: function
descriptionZh: 从函数签名生成 Pydantic 参数模式。
qualifiedName: langchain_core.tools.base.create_schema_from_function
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L264
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据函数签名创建 Pydantic 模式。

## 签名 {#signature}

```python
def create_schema_from_function(
    model_name: str,
    func: Callable[..., Any],
    *,
    filter_args: Sequence[str] | None = None,
    parse_docstring: bool = False,
    error_on_invalid_docstring: bool = False,
    include_injected: bool = True,
) -> TypeBaseModel:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="model_name"></span>`model_name` | `str` | 是 | 生成的 Pydantic 模式所使用的名称。 |
| <span id="func"></span>`func` | `Callable[..., Any]` | 是 | 用于生成模式的函数。 |
| <span id="filter_args"></span>`filter_args` | `Sequence[str] \| None` | 否 | 要从模式中排除的可选参数列表。未传入时使用 `FILTERED_ARGS`。默认值：`None`。 |
| <span id="parse_docstring"></span>`parse_docstring` | `bool` | 否 | 是否解析函数的文档字符串，以提取各参数的说明。默认值：`False`。 |
| <span id="error_on_invalid_docstring"></span>`error_on_invalid_docstring` | `bool` | 否 | 启用 `parse_docstring` 时，控制遇到无效的 Google 风格文档字符串是否抛出 `ValueError`。默认值：`False`。 |
| <span id="include_injected"></span>`include_injected` | `bool` | 否 | 是否在模式中保留注入参数。默认是 `True`，因为校验工具输入时，模式需要包含这些参数。默认值：`True`。 |

## 返回值 {#returns}

`TypeBaseModel`

字段与函数参数对应的 Pydantic 模型。
