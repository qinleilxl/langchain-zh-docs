---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/run_collector/RunCollectorCallbackHandler/example_id"
title: "example_id"
qualifiedName: "langchain_core.tracers.run_collector.RunCollectorCallbackHandler.example_id"
descriptionZh: "被追踪的示例 ID，会设置在收集的运行副本上。字符串输入先转换为 `UUID`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/run_collector.py#L27"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

被追踪的示例 ID，会设置在收集的运行副本上。字符串输入先转换为 `UUID`。

## 签名 {#signature}

~~~python
example_id = (
    UUID(example_id) if isinstance(example_id, str) else example_id
)
~~~
