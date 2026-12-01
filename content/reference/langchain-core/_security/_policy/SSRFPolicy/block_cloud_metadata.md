---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/_security/_policy/SSRFPolicy/block_cloud_metadata"
title: "block_cloud_metadata"
qualifiedName: "langchain_core._security._policy.SSRFPolicy.block_cloud_metadata"
descriptionZh: "控制策略是否阻止访问云环境的元数据服务。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_policy.py#L110"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

控制策略是否阻止访问云环境的元数据服务。

## 签名 {#signature}

~~~python
block_cloud_metadata: bool = True
~~~

默认为 `True`。保留此限制可避免服务器代外部用户访问自身的云环境元数据。
