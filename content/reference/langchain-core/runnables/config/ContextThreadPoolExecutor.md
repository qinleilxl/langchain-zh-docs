---
source: https://reference.langchain.com/python/langchain-core/runnables/config/ContextThreadPoolExecutor
title: ContextThreadPoolExecutor
kind: class
descriptionZh: 将调用方上下文复制到工作线程的线程池执行器。
qualifiedName: langchain_core.runnables.config.ContextThreadPoolExecutor
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/config.py#L607
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将调用方上下文复制到工作线程的线程池执行器。

## 签名 {#signature}

```python
class ContextThreadPoolExecutor(ThreadPoolExecutor):
    ...

ContextThreadPoolExecutor()
```

## 继承关系 {#extends}

- `ThreadPoolExecutor`

## 方法 {#methods}

- <span id="member-submit-0"></span>[`submit`](https://reference.langchain.com/python/langchain-core/runnables/config/ContextThreadPoolExecutor/submit)：将函数提交给执行器。
- <span id="member-map-1"></span>[`map`](https://reference.langchain.com/python/langchain-core/runnables/config/ContextThreadPoolExecutor/map)：将函数映射到一个或多个可迭代对象。
