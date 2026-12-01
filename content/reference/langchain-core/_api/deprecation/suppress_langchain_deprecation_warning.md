---
title: "suppress_langchain_deprecation_warning"
kind: "function"
descriptionZh: "在上下文范围内屏蔽 LangChain 的弃用警告。"
qualifiedName: "langchain_core._api.deprecation.suppress_langchain_deprecation_warning"
source: "https://reference.langchain.com/python/langchain-core/_api/deprecation/suppress_langchain_deprecation_warning"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_api/deprecation.py#L466"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在上下文范围内屏蔽 LangChain 的弃用警告。

同时屏蔽 `LangChainDeprecationWarning` 和 `LangChainPendingDeprecationWarning`。在此作用域内受到屏蔽的调用不会消耗弃用装饰器首次向用户发出警告的机会。

## 签名 {#signature}

~~~python
@contextlib.contextmanager
def suppress_langchain_deprecation_warning() -> Generator[None, None, None]
~~~

## 返回值 {#returns}

`Generator[None, None, None]`：上下文管理器，可用于 `with` 语句。
