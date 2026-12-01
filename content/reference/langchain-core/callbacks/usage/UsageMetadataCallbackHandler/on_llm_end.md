---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/usage/UsageMetadataCallbackHandler/on_llm_end"
title: "on_llm_end"
qualifiedName: "langchain_core.callbacks.usage.UsageMetadataCallbackHandler.on_llm_end"
descriptionZh: "模型运行结束时收集并汇总词元用量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/usage.py#L49"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

模型运行结束时收集并汇总词元用量。

## 签名 {#signature}

```python
def on_llm_end(
    self,
    response: LLMResult,
    **kwargs: Any,
) -> None:
    ...
```
