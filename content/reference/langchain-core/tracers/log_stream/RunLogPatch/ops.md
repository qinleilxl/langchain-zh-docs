---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch/ops"
title: "ops"
qualifiedName: "langchain_core.tracers.log_stream.RunLogPatch.ops"
descriptionZh: "按顺序描述如何从空字典构造运行状态的一组 JSON Patch 操作。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L135"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按顺序描述如何从空字典构造运行状态的一组 JSON Patch 操作。

这是日志的最小表示，可以序列化为 JSON 并传送到另一端。接收方可以使用任何兼容 [JSON Patch](https://jsonpatch.com) 的库重建运行状态。固定版在将补丁相加时，从 `None` 开始应用操作，首个根路径操作负责建立初始状态。

## 签名 {#signature}

~~~python
ops: list[dict[str, Any]]
~~~
