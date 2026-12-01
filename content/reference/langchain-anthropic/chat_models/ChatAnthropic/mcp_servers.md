---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/mcp_servers"
title: "mcp_servers"
kind: "attribute"
descriptionZh: "本次请求使用的 MCP 服务器列表。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.mcp_servers"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1552"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

本次请求使用的 MCP 服务器列表。

示例：`mcp_servers=[{"type": "url", "url": "https://mcp.example.com/mcp", "name": "example-mcp"}]`。


## 签名 {#signature}


~~~python
mcp_servers: list[dict[str, Any]] | None = None
~~~
