---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/pydantic/pre_init"
title: "pre_init"
qualifiedName: "langchain_core.utils.pydantic.pre_init"
descriptionZh: "将函数装饰为模型初始化前执行的验证器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/pydantic.py#L130"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将函数装饰为模型初始化前执行的验证器。

调用被装饰的函数之前，会按模型配置处理允许的字段别名，并给缺失或值为 `None` 的非必填字段填入默认值。字段配置了默认值工厂时，会调用该工厂。为保持验证顺序的向后兼容性，当前实现仍使用 `root_validator(pre=True)`。

## 签名 {#signature}

~~~python
pre_init(
    func: Callable[[Any, dict[str, Any]], Any],
) -> Callable[[Any, dict[str, Any]], Any]
~~~

## 参数 {#parameters}

- <span id="func"></span>`func`（`Callable[[Any, dict[str, Any]], Any]`）：模型初始化前调用的函数。它接收模型类和初始化值字典，并应返回用于初始化的值。

## 返回值 {#returns}

`Callable[[Any, dict[str, Any]], Any]`：包装后的验证函数。
