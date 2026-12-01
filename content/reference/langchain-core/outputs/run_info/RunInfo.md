---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/outputs/run_info/RunInfo"
title: "RunInfo"
qualifiedName: "langchain_core.outputs.run_info.RunInfo"
descriptionZh: "保存链或模型单次运行的元数据。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/run_info.py#L10"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存链或模型单次运行的元数据。

为兼容早期版本的 `langchain_core` 而保留。

> **警告：** 此模型将来可能弃用。可根据使用场景，通过回调或 [`astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events) API 获取 `run_id`。

## 签名 {#signature}

~~~python
RunInfo(
    *,
    run_id: UUID,
) -> None
~~~

## 基类 {#extends}

`pydantic.BaseModel`

## 字段 {#properties}

- <span id="member-run_id-0"></span>[`run_id`](https://reference.langchain.com/python/langchain-core/outputs/run_info/RunInfo/run_id)：模型或链一次运行的唯一标识符。
