---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/tracers/schemas/Run"
title: "Run"
qualifiedName: "langchain_core.tracers.schemas.Run"
descriptionZh: "`langsmith.RunTree` 的兼容别名。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/schemas.py#L10"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

`langsmith.RunTree` 的兼容别名。

该别名不是独立数据模型。追踪器和回调通过 `Run` 这个名字引用同一个 LangSmith 运行树类型，可用它表示根运行或某个子运行。

## 签名 {#signature}

~~~python
Run = RunTree
~~~

## 相关文档 {#related-docs}

- [定义代码评估器](https://docs.langchain.com/langsmith/code-evaluator-sdk)
- [评估图](https://docs.langchain.com/langsmith/evaluate-graph)
- [评估应用的中间步骤](https://docs.langchain.com/langsmith/evaluate-on-intermediate-steps)
- [获取实验的性能指标](https://docs.langchain.com/langsmith/fetch-perf-metrics-experiment)
