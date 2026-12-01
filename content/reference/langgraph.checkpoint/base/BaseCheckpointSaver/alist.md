---
source: https://reference.langchain.com/python/langgraph.checkpoint/base/BaseCheckpointSaver/alist
title: alist
kind: method
descriptionZh: 按条件异步列出检查点。
qualifiedName: langgraph.checkpoint.base.BaseCheckpointSaver.alist
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L468
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

按条件异步列出检查点。

## 签名 {#signature}

```python
async alist(
    self,
    config: RunnableConfig | None,
    *,
    filter: dict[str, Any] | None = None,
    before: RunnableConfig | None = None,
    limit: int | None = None,
) -> AsyncIterator[CheckpointTuple]
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig | None`）：筛选检查点所用的基础运行配置。
- <span id="filter"></span>`filter`（`dict[str, Any] | None`）：按检查点元数据进一步筛选的条件。
- <span id="before"></span>`before`（`RunnableConfig | None`）：只列出在此配置所指检查点之前创建的检查点。
- <span id="limit"></span>`limit`（`int | None`）：最多返回的检查点数。

## 返回值 {#returns}

`AsyncIterator[CheckpointTuple]`：返回符合条件的检查点元组异步迭代器。
