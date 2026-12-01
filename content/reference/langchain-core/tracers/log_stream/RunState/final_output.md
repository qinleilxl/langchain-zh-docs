---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/final_output"
title: "final_output"
qualifiedName: "langchain_core.tracers.log_stream.RunState.final_output"
descriptionZh: "根运行的最终输出，通常是对 `streamed_output` 逐项执行 `+` 的聚合结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L93"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根运行的最终输出，通常是对 `streamed_output` 逐项执行 `+` 的聚合结果。

如果对应的 `Runnable` 支持，运行期间也会不断更新这个值。

## 签名 {#signature}

~~~python
final_output: Any | None
~~~
