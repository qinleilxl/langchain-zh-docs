---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/_compat/pydantic_copy"
title: "pydantic_copy"
qualifiedName: "langchain_core.tracers._compat.pydantic_copy"
descriptionZh: "复制 Pydantic 模型，兼容 v1 和 v2。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_compat.py#L83"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

复制 Pydantic 模型，兼容 v1 和 v2。

固定实现根据 LangSmith 的 `Run` 模型在导入时选择 `model_copy()` 或 `copy()`。因此此辅助函数面向一起迁移 Pydantic 版本的 LangSmith 模型，例如 `Run` 和 `Example`，不应据此推断任意模型实际使用的版本。

## 签名 {#signature}

~~~python
def pydantic_copy(obj: T, **kwargs: Any) -> T:
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: T`：要复制的 Pydantic 模型。
- <span id="kwargs"></span>`**kwargs: Any`：转发给 `model_copy()` 或 `copy()` 的额外参数。

## 返回值 {#returns}

与输入类型相同的模型副本。
