---
title: "is_caller_internal"
kind: "function"
descriptionZh: "根据调用栈深度判断调用方是否来自 LangChain 内部。"
qualifiedName: "langchain_core._api.internal.is_caller_internal"
source: "https://reference.langchain.com/python/langchain-core/_api/internal/is_caller_internal"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/internal.py#L5"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据调用栈深度判断调用方是否来自 LangChain 内部。

从当前栈帧向上回溯 `depth` 层，检查模块名是否以 `langchain` 开头。无法获取栈帧、回溯越界或找不到模块名时，返回 `False`。

## 签名 {#signature}

~~~python
def is_caller_internal(depth: int = 2) -> bool
~~~

## 参数 {#parameters}

- `depth: int`（默认 `2`）：要往上回溯的栈帧数。

## 返回值 {#returns}

`bool`：如果该栈帧属于模块名以 `langchain` 开头的模块，返回 `True`。
