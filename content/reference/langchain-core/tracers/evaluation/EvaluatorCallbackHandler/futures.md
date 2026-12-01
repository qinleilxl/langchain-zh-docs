---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/futures"
title: "futures"
qualifiedName: "langchain_core.tracers.evaluation.EvaluatorCallbackHandler.futures"
descriptionZh: "保存正在执行的评估任务的 Future 弱引用集合。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L111"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存正在执行的评估任务的 Future 弱引用集合。

## 签名 {#signature}

~~~python
futures: weakref.WeakSet[Future[None]]
~~~
