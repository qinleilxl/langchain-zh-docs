---
title: "T"
kind: "attribute"
descriptionZh: "弃用装饰器使用的类型变量。"
qualifiedName: "langchain_core._api.deprecation.T"
source: "https://reference.langchain.com/python/langchain-core/_api/deprecation/T"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/deprecation.py#L93"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

弃用装饰器使用的类型变量。

除类和可调用对象外，上界还写入 `Any`，以便在不强制导入 `pydantic.v1` 的情况下处理 Pydantic v1 字段。

## 签名 {#signature}

~~~python
T = TypeVar("T", bound=type | Callable[..., Any] | Any)
~~~
