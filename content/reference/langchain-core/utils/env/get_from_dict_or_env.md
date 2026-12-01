---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/env/get_from_dict_or_env"
title: "get_from_dict_or_env"
qualifiedName: "langchain_core.utils.env.get_from_dict_or_env"
descriptionZh: "优先从字典读取值，再从环境变量读值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/env.py#L26"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

优先从字典读取值，再从环境变量读值。

遍历给定的键，取第一个真值并转换为字符串。如果字典里没有合适的值，调用 [`get_from_env`](https://reference.langchain.com/python/langchain-core/utils/env/get_from_env)。

## 签名 {#signature}

~~~python
get_from_dict_or_env(
    data: dict[str, Any],
    key: str | list[str],
    env_key: str,
    default: str | None = None,
) -> str
~~~

## 参数 {#parameters}

- <span id="data"></span>`data`（`dict[str, Any]`）：供查找的字典。
- <span id="key"></span>`key`（`str | list[str]`）：要检查的键名，或按顺序尝试的一组键名。
- <span id="env_key"></span>`env_key`（`str`）：字典没有合适的值时读取的环境变量。
- <span id="default"></span>`default`（`str | None`）：字典和环境变量都没有合适的值时使用的默认值。默认为 `None`。

## 返回值 {#returns}

`str`：转换为字符串的字典值，或环境变量值，或指定的默认值。

## 异常 {#raises}

找不到值且没有非 `None` 的默认值时抛出 `ValueError`。
