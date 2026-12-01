---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/guard_import"
title: "guard_import"
qualifiedName: "langchain_core.utils.utils.guard_import"
descriptionZh: "动态导入 Python 模块；导入失败时提供软件包安装提示。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L116"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

动态导入 Python 模块；导入失败时提供软件包安装提示。

用 `importlib.import_module()` 导入。只报告安装提示，不会安装任何软件包。

## 签名 {#signature}

~~~python
guard_import(
    module_name: str, *, pip_name: str | None = None, package: str | None = None
) -> Any
~~~

## 参数 {#parameters}

- <span id="module_name"></span>`module_name`（`str`）：要导入的 Python 模块名。
- <span id="pip_name"></span>`pip_name`（`str | None`）：报错时建议安装的发行包名称。默认为 `None`，此时从顶层模块名推导。
- <span id="package"></span>`package`（`str | None`）：相对导入时用来解析模块名的基准包。默认为 `None`。

## 返回值 {#returns}

`Any`：导入成功的模块。

## 异常 {#raises}

导入失败时抛出 `ImportError`，并附上依赖安装提示。
