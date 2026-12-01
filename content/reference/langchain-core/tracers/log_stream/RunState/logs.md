---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunState/logs"
title: "logs"
qualifiedName: "langchain_core.tracers.log_stream.RunState.logs"
descriptionZh: "由运行名映射到子运行日志条目的字典。设置筛选条件后，只包含符合条件的子运行。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/log_stream.py#L108"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

由运行名映射到子运行日志条目的字典。设置筛选条件后，只包含符合条件的子运行。

同名子运行在首次出现后会带上数字后缀，例如 `name:2`。

## 签名 {#signature}

~~~python
logs: dict[str, LogEntry]
~~~
