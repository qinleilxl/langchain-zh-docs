---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/globals/get_verbose"
title: "get_verbose"
qualifiedName: "langchain_core.globals.get_verbose"
descriptionZh: "读取全局详细输出设置。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/globals.py#L28"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

读取全局详细输出设置。

## 签名 {#signature}

~~~python
get_verbose() -> bool
~~~

## 返回值 {#returns}

`bool`：全局 `verbose` 设置的当前值，表示是否开启详细输出，初始值为 `False`。可通过 [`set_verbose`](https://reference.langchain.com/python/langchain-core/globals/set_verbose) 更改。
