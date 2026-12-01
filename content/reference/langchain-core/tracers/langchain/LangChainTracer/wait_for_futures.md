---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/wait_for_futures"
title: "wait_for_futures"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.wait_for_futures"
descriptionZh: "等待该追踪器的待发送任务完成。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L495"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

等待该追踪器的待发送任务完成。

在固定版本中，方法通过调用此追踪器客户端的 `flush()` 实现。

## 签名 {#signature}

~~~python
def wait_for_futures(self) -> None:
~~~
