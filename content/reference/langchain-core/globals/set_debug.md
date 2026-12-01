---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/globals/set_debug"
title: "set_debug"
qualifiedName: "langchain_core.globals.set_debug"
descriptionZh: "设置全局调试开关。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/globals.py#L37"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

设置全局调试开关。

## 签名 {#signature}

~~~python
set_debug(
    value: bool,
) -> None
~~~

## 参数 {#parameters}

- `value`（`bool`）：全局 `debug` 设置的新值。`True` 开启调试，`False` 关闭。

## 返回值 {#returns}

不返回值。可通过 [`get_debug`](https://reference.langchain.com/python/langchain-core/globals/get_debug) 读取当前设置。
