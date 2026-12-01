---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/aupdate"
title: "aupdate"
qualifiedName: "langchain_core.indexing.base.RecordManager.aupdate"
descriptionZh: "异步按键新增或更新记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L126"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步按键新增或更新记录。

## 签名 {#signature}

~~~python
async def aupdate(
        self,
        keys: Sequence[str],
        *,
        group_ids: Sequence[str | None] | None = None,
        time_at_least: float | None = None,
    ) -> None:
~~~

## 参数 {#parameters}

- <span id="keys"></span>`keys`：要新增或更新的记录键序列。
- <span id="group_ids"></span>`group_ids`：与各个键一一对应的分组 ID 序列。不传入时使用默认值 `None`。
- <span id="time_at_least"></span>`time_at_least`：写入时间的可选下限，默认为 `None`。实现可以用它核验存储系统的时钟；例如，若 PostgreSQL 的当前时间早于下限，则报错。这可降低时钟偏差的影响。

## 异常 {#raises}

- `ValueError`：`keys` 与 `group_ids` 的长度不一致。
