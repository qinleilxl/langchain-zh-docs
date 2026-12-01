---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/globals/set_verbose"
title: "set_verbose"
qualifiedName: "langchain_core.globals.set_verbose"
descriptionZh: "设置全局详细输出开关。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/globals.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

设置全局详细输出开关。

## 签名 {#signature}

~~~python
set_verbose(
    value: bool,
) -> None
~~~

## 参数 {#parameters}

- `value`（`bool`）：全局 `verbose` 设置的新值。`True` 开启详细输出，`False` 关闭。

## 返回值 {#returns}

不返回值。可通过 [`get_verbose`](https://reference.langchain.com/python/langchain-core/globals/get_verbose) 读取当前设置。
