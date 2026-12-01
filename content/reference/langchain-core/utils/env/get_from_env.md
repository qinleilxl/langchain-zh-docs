---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/env/get_from_env"
title: "get_from_env"
qualifiedName: "langchain_core.utils.env.get_from_env"
descriptionZh: "读取指定的环境变量，缺失时使用默认值或报错。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/env.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

读取指定的环境变量，缺失时使用默认值或报错。

这里不会读取字典。只有环境变量值为非空字符串时才使用该值；否则检查 `default`。

## 签名 {#signature}

~~~python
get_from_env(key: str, env_key: str, default: str | None = None) -> str
~~~

## 参数 {#parameters}

- <span id="key"></span>`key`（`str`）：供出错提示使用的配置项名称。
- <span id="env_key"></span>`env_key`（`str`）：要读取的环境变量名。
- <span id="default"></span>`default`（`str | None`）：变量不存在或值为空时返回的默认值。默认为 `None`。

## 返回值 {#returns}

`str`：找到的环境变量值，或指定的默认值。

## 异常 {#raises}

没有找到值且默认值为 `None` 时，抛出 `ValueError`。
