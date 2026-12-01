---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/globals/get_debug"
title: "get_debug"
qualifiedName: "langchain_core.globals.get_debug"
descriptionZh: "读取全局调试设置。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/globals.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

读取全局调试设置。

## 签名 {#signature}

~~~python
get_debug() -> bool
~~~

## 返回值 {#returns}

`bool`：全局 `debug` 设置的当前值，表示是否开启调试，初始值为 `False`。可通过 [`set_debug`](https://reference.langchain.com/python/langchain-core/globals/set_debug) 更改。
