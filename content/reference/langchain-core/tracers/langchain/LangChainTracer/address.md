---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/address"
title: "address"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.address"
descriptionZh: "用于向特定 LangSmith Agent 发送轨迹的地址。若提供，则在初始化时通过 `ensure_agent()` 规范化；未提供时为 `None`。Agent 寻址为 Beta 功能。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L182"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于向特定 LangSmith Agent 发送轨迹的地址。若提供，则在初始化时通过 `ensure_agent()` 规范化；未提供时为 `None`。Agent 寻址为 Beta 功能。

## 签名 {#signature}

~~~python
address = ls_address.ensure_agent(address) if address is not None else None
~~~
