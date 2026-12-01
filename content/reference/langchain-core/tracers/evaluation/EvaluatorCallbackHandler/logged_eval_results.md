---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler/logged_eval_results"
title: "logged_eval_results"
qualifiedName: "langchain_core.tracers.evaluation.EvaluatorCallbackHandler.logged_eval_results"
descriptionZh: "已记录的评估结果。以运行 ID 和参考示例 ID 的字符串组成元组作为键，每个键可以累积多个 `EvaluationResult`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L114"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

已记录的评估结果。以运行 ID 和参考示例 ID 的字符串组成元组作为键，每个键可以累积多个 `EvaluationResult`。

## 签名 {#signature}

~~~python
logged_eval_results: dict[tuple[str, str], list[EvaluationResult]]
~~~
