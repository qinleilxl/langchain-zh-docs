---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/log_error_once"
title: "log_error_once"
qualifiedName: "langchain_core.tracers.langchain.log_error_once"
descriptionZh: "每种错误只记录一次。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每种错误只记录一次。

按方法名与异常类型去重。同一方法再次抛出同类型异常时不会重复记录，即使异常消息不同。

## 签名 {#signature}

~~~python
def log_error_once(method: str, exception: Exception) -> None:
~~~

## 参数 {#parameters}

- <span id="method"></span>`method: str`：引发异常的方法名。
- <span id="exception"></span>`exception: Exception`：捕获到的异常。
