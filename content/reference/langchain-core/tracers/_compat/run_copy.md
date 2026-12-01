---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/_compat/run_copy"
title: "run_copy"
qualifiedName: "langchain_core.tracers._compat.run_copy"
descriptionZh: "复制运行对象，兼容 Pydantic v1 与 v2。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_compat.py#L39"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

复制运行对象，兼容 Pydantic v1 与 v2。

选择 `model_copy()` 或 `copy()`，并将关键字参数原样传入所选方法。

## 签名 {#signature}

~~~python
def run_copy(run: Run, **kwargs: Any) -> Run:
~~~

## 参数 {#parameters}

- <span id="run"></span>`run: Run`：要复制的运行对象。
- <span id="kwargs"></span>`**kwargs: Any`：转发给 `model_copy()` 或 `copy()` 的额外参数。

## 返回值 {#returns}

该运行对象的副本。
