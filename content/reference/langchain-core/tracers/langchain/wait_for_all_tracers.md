---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/wait_for_all_tracers"
title: "wait_for_all_tracers"
qualifiedName: "langchain_core.tracers.langchain.wait_for_all_tracers"
descriptionZh: "等待追踪器完成待发送的记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L72"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

等待追踪器完成待发送的记录。

固定版本会在全局 LangSmith 客户端已创建时调用其 `flush()`。如果显式传入了不同客户端，可用该追踪器的 `wait_for_futures()` 刷新其客户端。

## 签名 {#signature}

~~~python
def wait_for_all_tracers() -> None:
~~~

## 相关文档 {#related-docs}

- [追踪 LangChain Agent（Python 和 JS/TS）](https://docs.langchain.com/langsmith/trace-with-langchain)
