---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/evaluators"
title: "evaluators"
qualifiedName: "langchain_core.tracers.evaluation.EvaluatorCallbackHandler.evaluators"
descriptionZh: "将要执行的运行评估器序列。持久化根运行时会逐个提交这些评估器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L100"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将要执行的运行评估器序列。持久化根运行时会逐个提交这些评估器。

## 签名 {#signature}

~~~python
evaluators: Sequence[langsmith.RunEvaluator] = ()
~~~
