---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation/wait_for_all_evaluators"
title: "wait_for_all_evaluators"
qualifiedName: "langchain_core.tracers.evaluation.wait_for_all_evaluators"
descriptionZh: "等待当前所有评估追踪器的任务完成。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py#L31"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

等待当前所有评估追踪器的任务完成。

遍历仍存在的 `EvaluatorCallbackHandler` 实例，并等待各自记录的任务。没有待处理任务时直接返回。

## 签名 {#signature}

~~~python
def wait_for_all_evaluators() -> None:
~~~
