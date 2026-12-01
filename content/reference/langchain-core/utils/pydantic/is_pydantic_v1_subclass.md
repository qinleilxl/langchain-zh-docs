---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/is_pydantic_v1_subclass"
title: "is_pydantic_v1_subclass"
qualifiedName: "langchain_core.utils.pydantic.is_pydantic_v1_subclass"
descriptionZh: "判断指定的类是否继承自 Pydantic v1 兼容层的 BaseModel。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L79"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断指定的类是否继承自 Pydantic v1 兼容层的 `BaseModel`。

这里检查的是 Pydantic 2.x 提供的 `pydantic.v1.BaseModel` 兼容类，并非当前安装包的主版本号。

## 签名 {#signature}

~~~python
is_pydantic_v1_subclass(cls: type) -> bool
~~~

## 参数 {#parameters}

- `cls`：要检查的类。

## 返回值 {#returns}

`bool`：如果类是该基类或其子类，返回 `True`；否则返回 `False`。

## 异常 {#raises}

此函数直接调用 `issubclass`。传入非类对象时可能抛出 `TypeError`。
