---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/block_localhost"
title: "block_localhost"
qualifiedName: "langchain_core._security._policy.SSRFPolicy.block_localhost"
descriptionZh: "控制策略是否阻止本机地址。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L109"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

控制策略是否阻止本机地址。

## 签名 {#signature}

~~~python
block_localhost: bool = True
~~~

默认为 `True`。面向不受信任的输入时应保留默认限制。
