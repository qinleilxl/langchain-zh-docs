---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/run"
title: "run"
qualifiedName: "langchain_core.outputs.llm_result.LLMResult.run"
descriptionZh: "各个输入对应的模型运行元数据列表。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/llm_result.py#L51"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

各个输入对应的模型运行元数据列表。

每个条目用 [`RunInfo`](https://reference.langchain.com/python/langchain-core/outputs/run_info/RunInfo) 表示；未提供运行元数据时为 `None`。

## 签名 {#signature}

~~~python
run: list[RunInfo] | None = None
~~~
