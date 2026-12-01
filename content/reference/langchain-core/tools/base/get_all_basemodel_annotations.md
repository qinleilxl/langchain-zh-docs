---
source: https://reference.langchain.com/python/langchain-core/tools/base/get_all_basemodel_annotations
title: get_all_basemodel_annotations
kind: function
descriptionZh: 获取 Pydantic 模型及其父类的类型注解。
qualifiedName: langchain_core.tools.base.get_all_basemodel_annotations
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L1831
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取 Pydantic `BaseModel` 及其父类的全部类型注解。

## 签名 {#signature}

```python
def get_all_basemodel_annotations(
    cls: TypeBaseModel | Any, *, default_to_bound: bool = True
) -> dict[str, type | TypeVar]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="cls"></span>`cls` | `TypeBaseModel \| Any` | 是 | Pydantic `BaseModel` 类。 |
| <span id="default_to_bound"></span>`default_to_bound` | `bool` | 否 | `TypeVar` 有上界时，是否默认使用该上界。默认值：`True`。 |

## 返回值 {#returns}

`dict[str, type | TypeVar]`

将字段名映射到类型注解的 `dict`。
