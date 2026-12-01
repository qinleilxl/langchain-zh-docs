---
title: "default_init_validator"
kind: "function"
descriptionZh: "反序列化时阻止 Jinja2 模板的默认校验函数。"
qualifiedName: "langchain_core.load.load.default_init_validator"
source: "https://reference.langchain.com/python/langchain-core/load/load/default_init_validator"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L254"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

反序列化时阻止 Jinja2 模板的默认校验函数。

若未提供自定义校验器，`load()` 和 `loads()` 使用此函数。

## 签名 {#signature}

~~~python
def default_init_validator(
    class_path: tuple[str, ...],
    kwargs: dict[str, Any],
) -> None
~~~

## 参数 {#parameters}

- <span id="class_path"></span>`class_path: tuple[str, ...]`：正在反序列化的类路径元组。
- <span id="kwargs"></span>`kwargs: dict[str, Any]`：将传给类构造函数的关键字参数。

## 返回值 {#returns}

`None`：通过校验时不返回值。

## 异常 {#raises}

`ValueError`：构造参数中的模板格式为 `'jinja2'`。
