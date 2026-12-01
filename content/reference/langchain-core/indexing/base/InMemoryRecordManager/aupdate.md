---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/aupdate"
title: "aupdate"
qualifiedName: "langchain_core.indexing.base.InMemoryRecordManager.aupdate"
descriptionZh: "异步按键新增或更新记录。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L306"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步按键新增或更新记录。

异步接口直接调用同步的 [`update()`](https://reference.langchain.com/python/langchain-core/indexing/base/InMemoryRecordManager/update)，沿用同样的验证和写入规则。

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
- <span id="time_at_least"></span>`time_at_least`：写入时间的可选下限，默认为 `None`。对于非零的下限，写入时会与本机系统时间比较。

## 异常 {#raises}

- `ValueError`：非空 `group_ids` 的长度与 `keys` 不一致，或在写入时给出的时间下限晚于当前时间。
