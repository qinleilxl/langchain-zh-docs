---
title: "beta"
kind: "function"
descriptionZh: "将函数、类或属性标记为 beta 的装饰器工厂。"
qualifiedName: "langchain_core._api.beta_decorator.beta"
source: "https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/beta_decorator.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将函数、类或属性标记为 beta 的装饰器工厂。

装饰类方法或静态方法时，把 `@beta` 写在 `@classmethod` 或 `@staticmethod` 下方，直接装饰底层可调用对象。装饰属性时，把 `@beta` 写在 `@property` 上方。

如果将使用多重继承的基类 `C` 标记为测试阶段，`C` 必须显式定义自己的 `__init__`。否则，装饰器为 `C` 安装会发出警告的 `__init__` 时，会改变原有的构造方法继承行为。

**版本说明：** 上游文档把 `message` 描述为支持 `%(name)s`、`%(obj_type)s` 等占位符；在 1.8.0 的实现中，非空的自定义消息直接用作警告文本，不会替换占位符。

## 签名 {#signature}

~~~python
def beta(
    *,
    message: str = "",
    name: str = "",
    obj_type: str = "",
    addendum: str = "",
) -> Callable[[T], T]
~~~

## 示例 {#example}

以下是原文示例。1.8.0 中 `beta` 是装饰器工厂，实际用法应写成 `@beta()`，即使不传参数也要加括号。

~~~python
@beta
def the_function_to_annotate():
    pass
~~~

## 参数 {#parameters}

- <span id="message"></span>`message: str`（默认 `''`）：自定义警告消息，传入非空字符串时直接采用该文本。
- <span id="name"></span>`name: str`（默认 `''`）：被标记为 beta 的对象名称。
- <span id="obj_type"></span>`obj_type: str`（默认 `''`）：被标记为 beta 的对象类型。
- <span id="addendum"></span>`addendum: str`（默认 `''`）：追加到默认警告消息末尾的补充说明。

## 返回值 {#returns}

`Callable[[T], T]`：用于添加 beta 标记的装饰器。
