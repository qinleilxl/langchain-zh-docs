---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/run_has_token_event_map"
title: "run_has_token_event_map"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.run_has_token_event_map"
descriptionZh: "按运行 ID 的字符串记录是否已经收到 token 事件。每个运行只向轨迹写入第一个此类事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L186"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按运行 ID 的字符串记录是否已经收到 token 事件。每个运行只向轨迹写入第一个此类事件。

## 签名 {#signature}

~~~python
run_has_token_event_map: dict[str, bool] = {}
~~~
