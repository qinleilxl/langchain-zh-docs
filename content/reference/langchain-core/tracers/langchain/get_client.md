---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/get_client"
title: "get_client"
qualifiedName: "langchain_core.tracers.langchain.get_client"
descriptionZh: "获取缓存的 LangSmith 客户端。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L78"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取缓存的 LangSmith 客户端。

## 签名 {#signature}

~~~python
def get_client() -> Client:
~~~

## 返回值 {#returns}

`Client`：LangSmith 客户端。

## 相关文档 {#related-docs}

- [配置 Agent Server 以支持扩展](https://docs.langchain.com/langsmith/agent-server-scale)
- [连接身份验证服务提供商](https://docs.langchain.com/langsmith/add-auth-server)
- [在 Agent Server 中使用分布式追踪](https://docs.langchain.com/langsmith/agent-server-distributed-tracing)
- [部署到生产环境](https://docs.langchain.com/oss/python/deepagents/going-to-production)
- [为已部署的 Agent 添加语义搜索](https://docs.langchain.com/langsmith/semantic-search)
