---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/utils/secret_from_env"
title: "secret_from_env"
qualifiedName: "langchain_core.utils.utils.secret_from_env"
descriptionZh: "创建读取环境变量并包装为 SecretStr 的工厂函数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/utils.py#L442"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

创建读取环境变量并包装为 SecretStr 的工厂函数。

返回的工厂函数在调用时查找环境变量，并把找到的值包装为 Pydantic `SecretStr`。已设置但为空的环境变量也会被读取。

## 签名 {#signature}

~~~python
secret_from_env(
    key: str | Sequence[str],
    /,
    *,
    default: str | _NoDefaultType | None = _NoDefault,
    error_message: str | None = None,
) -> Callable[[], SecretStr | None] | Callable[[], SecretStr]
~~~

## 参数 {#parameters}

- <span id="key"></span>`key`（`str | Sequence[str]`）：要读取的环境变量名，或按优先级排列的名称。
- <span id="default"></span>`default`（`str | _NoDefaultType | None`）：变量都不存在时使用的默认值；普通字符串会包装成 `SecretStr`。可显式设为 `None`；省略则没有默认值。
- <span id="error_message"></span>`error_message`（`str | None`）：找不到变量且未提供默认值时使用的错误消息，默认为 `None`。

## 返回值 {#returns}

`Callable[[], SecretStr | None] | Callable[[], SecretStr]`：不接收参数的工厂函数。

## 异常 {#raises}

找不到变量且未提供默认值时，工厂函数抛出 `ValueError`。
