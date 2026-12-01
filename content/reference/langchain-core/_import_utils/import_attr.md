---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/_import_utils/import_attr"
title: "import_attr"
qualifiedName: "langchain_core._import_utils.import_attr"
descriptionZh: "从指定 Python 包中的模块导入属性。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_import_utils.py#L4"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从指定 Python 包中的模块导入属性。

## 签名 {#signature}

~~~python
import_attr(
    attr_name: str,
    module_name: str | None,
    package: str | None,
) -> object
~~~

这是包内部的延迟导入辅助函数。它供 `__init__.py` 自定义的 `__getattr__` 使用，在读取属性时才执行导入。

## 参数 {#parameters}

- `attr_name`（`str`）：要导入的属性名。
- `module_name`（`str | None`）：包含该属性的模块名称。为 `None` 时，直接从指定包内导入以 `attr_name` 命名的子模块。
- `package`（`str | None`）：用于解析相对导入的包名。

## 返回值 {#returns}

`object`：导入的对象。

## 异常 {#raises}

- `ImportError`：找不到指定的模块。
- `AttributeError`：模块或包中没有对应的属性。
