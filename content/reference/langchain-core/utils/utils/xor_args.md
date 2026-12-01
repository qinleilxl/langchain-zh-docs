---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/xor_args"
title: "xor_args"
qualifiedName: "langchain_core.utils.utils.xor_args"
descriptionZh: "验证每组互斥关键字参数中恰好有一个参数不为 None。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

验证每组互斥关键字参数中恰好有一个参数不为 None。

装饰器只检查调用时传入的关键字参数。是否提供的判断依据是不为 `None`，因此 `False` 和空字符串也算已提供。

## 签名 {#signature}

~~~python
xor_args(*arg_groups: tuple[str, ...]) -> Callable[..., Any]
~~~

## 参数 {#parameters}

- <span id="arg_groups"></span>`*arg_groups`（`tuple[str, ...]`）：每一组是由若干关键字参数名构成的元组；每组都必须恰有一个非空值。

## 返回值 {#returns}

`Callable[..., Any]`：为目标函数添加互斥检查的装饰器。

## 异常 {#raises}

某一组不符合要求时抛出 `ValueError`，不会调用被装饰函数。
