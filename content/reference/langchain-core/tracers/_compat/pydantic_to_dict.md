---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/_compat/pydantic_to_dict"
title: "pydantic_to_dict"
qualifiedName: "langchain_core.tracers._compat.pydantic_to_dict"
descriptionZh: "将 Pydantic 模型转换为字典，兼容 v1 和 v2。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_compat.py#L68"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将 Pydantic 模型转换为字典，兼容 v1 和 v2。

固定实现根据 LangSmith 的 `Run` 模型在导入时选择 `model_dump()` 或 `dict()`，不单独检查传入的模型。此辅助函数面向一起迁移 Pydantic 版本的 LangSmith 模型。

## 签名 {#signature}

~~~python
def pydantic_to_dict(obj: Any, **kwargs: Any) -> dict[str, Any]:
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: Any`：要转换为字典的 Pydantic 模型。
- <span id="kwargs"></span>`**kwargs: Any`：转发给 `model_dump()` 或 `dict()` 的额外参数。

## 返回值 {#returns}

模型的字典表示。
