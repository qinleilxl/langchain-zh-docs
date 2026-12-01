---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/env/env_var_is_set"
title: "env_var_is_set"
qualifiedName: "langchain_core.utils.env.env_var_is_set"
descriptionZh: "检查环境变量是否存在，并排除指定的空值和假值字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/env.py#L9"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检查环境变量是否存在，并排除指定的空值和假值字符串。

## 签名 {#signature}

~~~python
env_var_is_set(env_var: str) -> bool
~~~

## 参数 {#parameters}

- <span id="env_var"></span>`env_var`（`str`）：待检查的环境变量名。

## 返回值 {#returns}

`bool`：变量存在且值不是空字符串、`"0"`、`"false"` 或 `"False"` 时返回 `True`；否则返回 `False`。
