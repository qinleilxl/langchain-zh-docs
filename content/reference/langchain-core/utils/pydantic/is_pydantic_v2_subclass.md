---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v2_subclass"
title: "is_pydantic_v2_subclass"
qualifiedName: "langchain_core.utils.pydantic.is_pydantic_v2_subclass"
descriptionZh: "判断指定的类是否继承自 Pydantic v2 的 BaseModel。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L88"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断指定的类是否继承自 Pydantic v2 的 `BaseModel`。

此函数检测的是 Pydantic v2 的 `pydantic.BaseModel`，不包含 v1 兼容基类。

## 签名 {#signature}

~~~python
is_pydantic_v2_subclass(cls: type) -> TypeGuard[type[BaseModel]]
~~~

## 参数 {#parameters}

- `cls`：要检查的类。

## 返回值 {#returns}

`TypeGuard[type[BaseModel]]`：如果类是该基类或其子类，返回 `True`。静态类型检查器可据此把 `cls` 缩小为 `type[BaseModel]`。

## 异常 {#raises}

此函数直接调用 `issubclass`。传入非类对象时可能抛出 `TypeError`。
