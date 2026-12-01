---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware/searchable_tool_names"
title: "searchable_tool_names"
qualifiedName: "langchain.agents.middleware.provider_tool_search.ProviderToolSearchMiddleware.searchable_tool_names"
descriptionZh: "构造时指定、需要通过提供商工具搜索延迟加载的工具名称集合。传入的工具实例会按其名称加入集合。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/provider_tool_search.py#L101"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

构造时指定、需要通过提供商工具搜索延迟加载的工具名称集合。传入的工具实例会按其名称加入集合。

## 签名 {#signature}

```python
self.searchable_tool_names = _to_tool_names(searchable_tools)
```
