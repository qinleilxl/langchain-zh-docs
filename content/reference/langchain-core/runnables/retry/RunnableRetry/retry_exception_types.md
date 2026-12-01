---
source: https://reference.langchain.com/python/langchain-core/runnables/retry/RunnableRetry/retry_exception_types
title: retry_exception_types
kind: attribute
descriptionZh: 规定哪些类型的异常应触发重试，也可用函数做出判断。
qualifiedName: langchain_core.runnables.retry.RunnableRetry.retry_exception_types
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/retry.py#L116
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

要重试的异常类型，也可以提供一个根据异常决定是否重试的可调用对象。默认对所有异常进行重试。

通常只对可能是暂时性的异常进行重试，例如网络错误。

适合重试的错误包括所有服务端错误（5xx），以及部分客户端错误（4xx），例如 429 Too Many Requests。

## 签名 {#signature}

```python
retry_exception_types: tuple[type[BaseException], ...] | Callable[[BaseException], bool] = (Exception,)
```
