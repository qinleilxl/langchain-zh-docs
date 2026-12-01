---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/core/_TracerCore/run_map"
title: "run_map"
qualifiedName: "langchain_core.tracers.core._TracerCore.run_map"
descriptionZh: "从运行 ID 字符串映射到活动 `Run` 对象的字典。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/core.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从运行 ID 字符串映射到活动 `Run` 对象的字典。

用于查找父运行和更新尚未结束的运行。条目通常在结束时清理，也可以通过构造函数传入共享映射。

## 签名 {#signature}

~~~python
run_map = run_map if run_map is not None else {}
~~~
