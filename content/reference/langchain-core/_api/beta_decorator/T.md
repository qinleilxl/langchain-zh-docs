---
title: "T"
kind: "attribute"
descriptionZh: "beta 装饰器使用的类型变量。"
qualifiedName: "langchain_core._api.beta_decorator.T"
source: "https://reference.langchain.com/python/langchain-core/_api/beta_decorator/T"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/beta_decorator.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

beta 装饰器使用的类型变量。

取值范围由 `Callable[..., Any] | type | property` 限定，即可调用对象、类或属性。装饰前后的类型都标为 `T`。

## 签名 {#signature}

~~~python
T = TypeVar("T", bound=Callable[..., Any] | type | property)
~~~
