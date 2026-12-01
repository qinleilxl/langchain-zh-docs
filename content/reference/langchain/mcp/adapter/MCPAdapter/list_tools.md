---
source: https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter/list_tools
title: list_tools
kind: method
descriptionZh: 异步发现远端 MCP 工具，并将其转换成可在 LangChain 中使用的工具。
qualifiedName: langchain.mcp.adapter.MCPAdapter.list_tools
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c0344e0cee824c1c6489ba972cea171ff193d234/libs/langchain_v1/langchain/mcp/adapter.py#L221
licenseSource: https://github.com/langchain-ai/langchain/blob/c0344e0cee824c1c6489ba972cea171ff193d234/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
async def list_tools(
    self,
    *,
    cache_mode: CacheMode = "use",
) -> list[BaseTool]:
    ...
```

## 参数 {#parameters}

### `cache_mode` {#cache_mode}

`cache_mode` 只影响此次工具发现如何读写客户端的服务端响应缓存（SEP-2549），不会替你启用缓存。是否启用缓存，以及是否按身份隔离，由 `Client(cache=...)` 配置。

| 值 | 行为 |
| --- | --- |
| `"use"`（默认） | 如果有缓存且仍在服务端提示的有效期内，返回缓存的工具列表。留意 FastMCP 的 `ClientGroup.list_tools()` 自身默认使用 `"refresh"`。 |
| `"refresh"` | 请求服务端并更新缓存。 |
| `"bypass"` | 完全跳过缓存。 |

## 返回值 {#returns}

返回 `list[BaseTool]`。每个工具都通过异步方式调用对应的 MCP 工具，并保留对适配器客户端的引用，因此离开 [`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 的异步上下文后仍可调用。
