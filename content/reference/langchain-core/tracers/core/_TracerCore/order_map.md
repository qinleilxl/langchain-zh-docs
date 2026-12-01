---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/core/_TracerCore/order_map"
title: "order_map"
qualifiedName: "langchain_core.tracers.core._TracerCore.order_map"
descriptionZh: "从运行 UUID 映射到 `(trace_id, dotted_order)` 的字典。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/core.py#L115"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从运行 UUID 映射到 `(trace_id, dotted_order)` 的字典。

用于恢复父运行所属轨迹及其分层顺序。默认随追踪器释放，而非在每次运行结束时逐项清空；也可以在多个追踪器之间共享它。

## 签名 {#signature}

~~~python
order_map = order_map if order_map is not None else {}
~~~
