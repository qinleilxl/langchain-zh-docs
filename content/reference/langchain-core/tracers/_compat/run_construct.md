---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/_compat/run_construct"
title: "run_construct"
qualifiedName: "langchain_core.tracers._compat.run_construct"
descriptionZh: "不执行验证，直接构造 `Run`；兼容 Pydantic v1 与 v2。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/_compat.py#L54"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

不执行验证，直接构造 `Run`；兼容 Pydantic v1 与 v2。

会根据固定版本的 Pydantic 接口调用 `model_construct()` 或 `construct()`。

## 签名 {#signature}

~~~python
def run_construct(**kwargs: Any) -> Run:
~~~

## 参数 {#parameters}

- <span id="kwargs"></span>`**kwargs: Any`：要在新运行对象上设置的字段。

## 返回值 {#returns}

不经验证直接创建的 `Run` 实例。
