---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/lock"
title: "lock"
qualifiedName: "langchain_core.tracers.evaluation.EvaluatorCallbackHandler.lock"
descriptionZh: "用于保护 `logged_eval_results` 写入的线程锁。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L115"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于保护 `logged_eval_results` 写入的线程锁。

## 签名 {#signature}

~~~python
lock: threading.Lock
~~~
