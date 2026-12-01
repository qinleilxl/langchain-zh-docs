---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_start"
title: "on_retriever_start"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_retriever_start"
descriptionZh: "检索器开始运行时建立追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L453"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器开始运行时建立追踪。

创建运行记录，其中包含查询、运行配置和父运行 ID。

## 签名 {#signature}

~~~python
def on_retriever_start(
    self,
    serialized: dict[str, Any],
    query: str,
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    name: str | None = None,
    **kwargs: Any,
) -> Run:
~~~

## 参数 {#parameters}

- <span id="serialized"></span>`serialized: dict[str, Any]`：序列化后的检索器信息。
- <span id="query"></span>`query: str`：传给检索器的查询文本。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="parent_run_id"></span>`parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- <span id="tags"></span>`tags: list[str] | None`：与运行关联的标签。
- <span id="metadata"></span>`metadata: dict[str, Any] | None`：与运行关联的元数据。
- <span id="name"></span>`name: str | None`：运行的名称。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
