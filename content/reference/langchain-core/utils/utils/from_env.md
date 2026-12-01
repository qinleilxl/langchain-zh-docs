---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/from_env"
title: "from_env"
qualifiedName: "langchain_core.utils.utils.from_env"
descriptionZh: "创建调用时才读取环境变量的工厂函数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L368"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

创建调用时才读取环境变量的工厂函数。

每次调用返回的函数时都会重新读取环境变量。只要变量存在就使用它，即便值是空字符串。

## 签名 {#signature}

~~~python
from_env(
    key: str | Sequence[str],
    /,
    *,
    default: str | _NoDefaultType | None = _NoDefault,
    error_message: str | None = None,
) -> Callable[[], str] | Callable[[], str | None]
~~~

## 参数 {#parameters}

- <span id="key"></span>`key`（`str | Sequence[str]`）：要读取的环境变量名，或按优先级排列的名称。
- <span id="default"></span>`default`（`str | _NoDefaultType | None`）：变量都不存在时返回的默认值；可显式设为 `None`。如果省略，就没有默认值。
- <span id="error_message"></span>`error_message`（`str | None`）：找不到变量且未提供默认值时使用的错误消息；默认为 `None`。

## 返回值 {#returns}

`Callable[[], str] | Callable[[], str | None]`：不接收参数的工厂函数。

## 异常 {#raises}

找不到变量且未提供默认值时，工厂函数抛出 `ValueError`。
