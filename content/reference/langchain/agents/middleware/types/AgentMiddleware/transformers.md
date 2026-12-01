---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers"
title: "transformers"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.transformers"
descriptionZh: "中间件注册的流转换器工厂。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L415"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

中间件注册的流转换器工厂。

每一项都是感知作用域的工厂，以 `factory(scope)` 调用，因此每次调用都会获得新实例。编译图时，这些工厂与 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 的 `transformers` 参数合并，排在 `ToolCallTransformer` 之后、用户提供的条目之前。

## 签名 {#signature}

```python
transformers: Sequence[TransformerFactory] = ()
```
