---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/flatten"
title: "flatten"
qualifiedName: "langchain_core.outputs.llm_result.LLMResult.flatten"
descriptionZh: "按输入提示拆分批量生成结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/llm_result.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按输入提示拆分批量生成结果。

遍历 `generations` 的外层列表，为每个输入提示返回一个新的 `LLMResult`。该对象的 `generations` 仍然是二维列表，保留该提示的全部候选结果。

仅第一个返回对象会保留原 `llm_output` 中的 token 用量。若原 `llm_output` 不为 `None`，其余结果会各自复制该字典，并将 `token_usage` 置为空字典，以免下游重复计数。此操作不复制 `run`。

> **版本说明：** 在 1.8.0 中，实际实现按输入提示拆分，不是按候选结果拆分。

## 签名 {#signature}

~~~python
def flatten(self) -> list[LLMResult]:
~~~

## 返回值 {#returns}

`list[LLMResult]`：按原输入顺序排列的结果对象；没有输入时返回空列表。
