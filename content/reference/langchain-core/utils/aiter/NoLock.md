---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/NoLock"
title: "NoLock"
qualifiedName: "langchain_core.utils.aiter.NoLock"
descriptionZh: "实现异步上下文管理协议，但不实际加锁的占位类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L87"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

实现异步上下文管理协议，但不实际加锁的占位类。

## 签名 {#signature}

~~~python
NoLock()
~~~

进入和退出上下文时不会获取或释放锁，也不会抑制异常。
