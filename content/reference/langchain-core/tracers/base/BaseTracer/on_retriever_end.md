---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_end"
title: "on_retriever_end"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_retriever_end"
descriptionZh: "检索器完成时结束追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L520"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器完成时结束追踪。

在运行记录中保存返回的文档。

## 签名 {#signature}

~~~python
@override
def on_retriever_end(
    self, documents: Sequence[Document], *, run_id: UUID, **kwargs: Any
) -> Run:
~~~

## 参数 {#parameters}

- <span id="documents"></span>`documents: Sequence[Document]`：检索器返回的文档序列。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
