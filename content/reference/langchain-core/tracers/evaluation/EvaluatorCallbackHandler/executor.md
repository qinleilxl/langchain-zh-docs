---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/executor"
title: "executor"
qualifiedName: "langchain_core.tracers.evaluation.EvaluatorCallbackHandler.executor"
descriptionZh: "运行评估器的线程池执行器。若为 `None`，评估在调用线程中直接执行。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L56"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

运行评估器的线程池执行器。若为 `None`，评估在调用线程中直接执行。

## 签名 {#signature}

~~~python
executor: ThreadPoolExecutor | None = None
~~~
