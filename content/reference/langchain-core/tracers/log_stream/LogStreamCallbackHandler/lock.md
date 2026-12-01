---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler/lock"
title: "lock"
qualifiedName: "langchain_core.tracers.log_stream.LogStreamCallbackHandler.lock"
descriptionZh: "处理器用于为同名子运行分配日志键的线程锁。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L292"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

处理器用于为同名子运行分配日志键的线程锁。

## 签名 {#signature}

~~~python
lock = threading.Lock()
~~~
