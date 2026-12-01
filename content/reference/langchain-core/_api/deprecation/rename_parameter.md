---
title: "rename_parameter"
kind: "function"
descriptionZh: "以装饰器声明函数参数从 old 改名为 new。"
qualifiedName: "langchain_core._api.deprecation.rename_parameter"
source: "https://reference.langchain.com/python/langchain-core/_api/deprecation/rename_parameter"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/deprecation.py#L588"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

以装饰器声明函数参数从 `old` 改名为 `new`。

被装饰函数的实现应只使用新参数名。调用方仍以关键字传入旧参数时，会收到 `LangChainDeprecationWarning`，其值会转交给新参数。固定版 1.8.0 中，如果同时以关键字传入新旧参数，会直接引发异常；原文所说的「旧值优先」与实现不符。

## 签名 {#signature}

~~~python
def rename_parameter(
    *,
    since: str,
    removal: str,
    old: str,
    new: str,
) -> Callable[[Callable[_P, _R]], Callable[_P, _R]]
~~~

## 示例 {#example}

以下保留原文示例。它使用的位置参数写法不符合 1.8.0 的签名；实际请从 `langchain_core._api.deprecation` 导入 `rename_parameter`，写成 `@rename_parameter(since="3.1", removal="4.0", old="bad_name", new="good_name")`。

~~~python
@_api.rename_parameter("3.1", "bad_name", "good_name")
def func(good_name): ...
~~~

## 参数 {#parameters}

- <span id="since"></span>`since: str`：参数改名的版本。
- <span id="removal"></span>`removal: str`：移除旧参数名的版本。
- <span id="old"></span>`old: str`：旧参数名。
- <span id="new"></span>`new: str`：新参数名。

## 返回值 {#returns}

`Callable[[Callable[_P, _R]], Callable[_P, _R]]`：用于兼容旧参数名的装饰器。

## 异常 {#raises}

`TypeError`：一次调用同时以关键字提供了旧参数和新参数。
