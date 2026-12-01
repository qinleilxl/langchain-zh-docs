---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/_compat/run_to_dict"
title: "run_to_dict"
qualifiedName: "langchain_core.tracers._compat.run_to_dict"
descriptionZh: "将运行转换为字典，兼容 Pydantic v1 与 v2。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_compat.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将运行转换为字典，兼容 Pydantic v1 与 v2。

选择 `model_dump()` 或 `dict()`，并将关键字参数原样传入所选方法。

## 签名 {#signature}

~~~python
def run_to_dict(run: Run, **kwargs: Any) -> dict[str, Any]:
~~~

## 参数 {#parameters}

- <span id="run"></span>`run: Run`：要转换为字典的运行对象。
- <span id="kwargs"></span>`**kwargs: Any`：转发给 `model_dump()` 或 `dict()` 的额外参数。

## 返回值 {#returns}

运行的字典表示。
