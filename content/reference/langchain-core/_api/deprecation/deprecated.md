---
title: "deprecated"
kind: "function"
descriptionZh: "将函数、类或属性标记为已弃用的装饰器工厂。"
qualifiedName: "langchain_core._api.deprecation.deprecated"
source: "https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/deprecation.py#L119"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将函数、类或属性标记为已弃用的装饰器工厂。

装饰类方法或静态方法时，把 `@deprecated` 写在 `@classmethod` 或 `@staticmethod` 下方，直接装饰底层可调用对象。装饰属性时，把 `@deprecated` 写在 `@property` 上方。

如果将使用多重继承的基类 `C` 标记为已弃用，`C` 必须显式定义自己的 `__init__`。否则，装饰器为 `C` 安装会发出警告的 `__init__` 时，会改变原有的构造方法继承行为。

参数含义基本与 [`warn_deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/warn_deprecated) 相同。未指定 `obj_type` 时，类使用 `class`，属性使用 `attribute`，其他对象通常使用 `function`。

**版本说明：** 上游文档称自定义消息会替换 `%(since)s`、`%(name)s`、`%(alternative)s`、`%(obj_type)s`、`%(addendum)s` 和 `%(removal)s`。1.8.0 实际会直接使用非空的自定义消息，不会做占位符替换。

## 签名 {#signature}

~~~python
def deprecated(
    since: str,
    *,
    message: str = "",
    name: str = "",
    alternative: str = "",
    alternative_import: str = "",
    pending: bool = False,
    obj_type: str = "",
    addendum: str = "",
    removal: str = "",
    package: str = "",
) -> Callable[[T], T]
~~~

## 示例 {#example}

以下原文示例把函数标记为从 1.4.0 起弃用。

~~~python
@deprecated("1.4.0")
def the_function_to_deprecate():
    pass
~~~

## 参数 {#parameters}

- <span id="since"></span>`since: str`：该 API 开始弃用的版本。
- <span id="message"></span>`message: str`（默认 `''`）：自定义弃用警告。传入非空字符串时直接采用该文本；否则按其他参数生成默认消息。
- <span id="name"></span>`name: str`（默认 `''`）：已弃用对象的名称。
- <span id="alternative"></span>`alternative: str`（默认 `''`）：可替代已弃用 API 的其他 API 名称。填写后，默认警告会提示使用该替代项。
- <span id="alternative_import"></span>`alternative_import: str`（默认 `''`）：替代 API 的完整导入路径。与 `alternative` 二选一。
- <span id="pending"></span>`pending: bool`（默认 `False`）：为 `True` 时，发出 `LangChainPendingDeprecationWarning`（属于 `PendingDeprecationWarning`），而不是 `LangChainDeprecationWarning`。不能与非空的 `removal` 同用。
- <span id="obj_type"></span>`obj_type: str`（默认 `''`）：已弃用对象的类型。
- <span id="addendum"></span>`addendum: str`（默认 `''`）：追加到默认警告消息末尾的补充说明。
- <span id="removal"></span>`removal: str`（默认 `''`）：预计移除该 API 的版本。保持空字符串时，默认警告不显示移除版本。不能与 `pending=True` 同用。
- <span id="package"></span>`package: str`（默认 `''`）：已弃用对象所属的包。

## 返回值 {#returns}

`Callable[[T], T]`：用于添加弃用标记的装饰器。

## 异常 {#raises}

`ValueError`：同时传入非空的 `alternative` 和 `alternative_import`；`alternative_import` 不是带模块名的完整路径；或将 `pending=True` 与非空的 `removal` 一起使用。
