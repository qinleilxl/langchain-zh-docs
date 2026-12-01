---
title: "Authentication"
titleZh: "MCP 身份验证"
source: https://docs.langchain.com/oss/python/langchain/mcp/auth
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# MCP 身份验证

> 在 LangChain 中使用 Bearer 令牌、OAuth 2.1 或按用户分配的凭证，对 MCP 连接验证身份。

大多数远程 MCP 服务器要求进行身份验证。[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 让 FastMCP 负责身份验证，因此任何 `fastmcp.Client` 接受的凭证都可以使用，包括静态 [Bearer 令牌](#bearer-token)、完整的 [OAuth 2.1](#oauth-authentication) 流程，或任意 [`httpx.Auth`](https://www.python-httpx.org/advanced/authentication/)。先给预先构建的客户端配置凭证，再把客户端交给适配器。如果一个智能体连接多个服务器，请使用[按服务器验证身份](#per-server-authentication)；在部署中则应[按用户验证身份](#per-user-authentication)，使每次运行都以调用方的身份连接服务器。

> [!NOTE]
>
> `langchain.mcp` 命名空间要求 `langchain[mcp]>=1.4.0`，目前处于 Beta 阶段。API 可能变化。

## Bearer 令牌 {#bearer-token}

最简单的情形是把预先配置的令牌放入 `Authorization: Bearer <token>` 标头，由服务器验证。这个过程不涉及发现、浏览器或令牌刷新。将令牌传给客户端的 `auth`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastmcp.client import Client
from langchain.mcp import MCPAdapter


async def load_tools_with_bearer(url: str, token: str) -> list:
    # `auth` accepts a bearer-token string, the literal "oauth" (full OAuth 2.1
    # with dynamic client registration), or any `httpx.Auth`.
    async with MCPAdapter(Client(url, auth=token)) as adapter:
        return await adapter.list_tools()
```

`auth` 参数可接受 Bearer 令牌字符串、字面量 `"oauth"` 或任意 `httpx.Auth`。在通过 `MCPConfig` 连接的一组服务器中，每个服务器使用相同的密钥。

## OAuth 身份验证 {#oauth-authentication}

如果服务器自行签发凭证，请传入字面量字符串 `"oauth"`。FastMCP 会执行完整的 OAuth 2.1 流程，包括发现、[动态客户端注册](https://modelcontextprotocol.io/specification/draft/basic/authorization)、浏览器重定向及令牌交换。动态客户端注册是指客户端在运行时自行注册，无需预先配置客户端 ID：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async def load_tools_with_oauth(url: str) -> list:
    # "oauth" runs discovery, dynamic client registration, the browser redirect,
    # and the token exchange. Pass `OAuth(..., token_storage=...)` to persist
    # tokens across runs instead of repeating the browser step each time.
    async with MCPAdapter(Client(url, auth="oauth")) as adapter:
        return await adapter.list_tools()
```

默认情况下，令牌只保留在内存中，因此每次运行都要重复浏览器步骤。若要让令牌在多次运行之间持久保留，请传入预先配置了令牌存储的 `OAuth` 提供程序：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastmcp.client import Client
from fastmcp.client.auth import OAuth

oauth = OAuth(mcp_url="https://example.com/mcp", token_storage=...)
client = Client("https://example.com/mcp", auth=oauth)
```

FastMCP 为 Auth0、WorkOS、Okta 等常见身份提供商提供相应的支持。对于这些提供商，客户端都会执行同样的流程。参见 FastMCP 的 [OAuth 身份验证](https://gofastmcp.com/clients/auth/oauth)文档。

## 按服务器验证身份 {#per-server-authentication}

当一个智能体连接多个服务器时，每台服务器可能需要不同凭证。使用 [`ClientGroup`](https://docs.langchain.com/oss/python/langchain/mcp/connections#independent-connections-with-clientgroup) 让每台服务器采用自己的连接，并分别给每个客户端设置 `auth`，以便独立验证身份：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastmcp.client.group import ClientGroup


async def load_with_per_server_auth(
    billing_url: str, docs_token: str, docs_url: str
) -> list:
    # Each server carries its own credential. A `ClientGroup` keeps one
    # connection per server, so each authenticates independently.
    group = ClientGroup(
        {
            "billing": Client(billing_url, auth="oauth"),
            "docs": Client(docs_url, auth=docs_token),
        }
    )
    async with MCPAdapter(group) as adapter:
        return await adapter.list_tools()
```

## 按用户验证身份 {#per-user-authentication}

在部署环境中，每次运行都应以发起用户的身份连接 MCP 服务器，不应共用同一份凭证。这个做法分两步：

1. **在 LangSmith Agent Server 上验证调用方的身份。** [自定义身份验证处理器](https://docs.langchain.com/langsmith/auth.md)会将传入请求解析为用户身份。每次运行会从自己的运行时中读取这个身份。
2. **签发或交换该用户的凭证。** 在[图工厂](https://docs.langchain.com/oss/python/langchain/mcp/connections.md#scale-a-deployment)中读取用户身份，并使用该用户专属的令牌构建 MCP 客户端，使连接携带这个用户的授权。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastmcp.client import Client
from fastmcp.client.auth import BearerAuth

CONFIG = {
    "mcpServers": {
        "docs": { "url": "https://example.com/mcp" }
    }
}

async def make_graph(runtime):
    user = runtime.user.identity if runtime.user is not None else "anonymous"
    auth = BearerAuth(token_for(user))  # exchange for a per-user token
    async with MCPAdapter(Client(CONFIG, auth=auth)) as adapter:
        tools = await adapter.list_tools()
        return create_agent("claude-sonnet-5", tools)
```

在生产环境中，`token_for` 代表部署已有的机制。例如，可以使用将会话换成用户专属令牌的 OAuth 网关，或使用为每个身份运行授权码流程的 `fastmcp.client.auth` 提供程序。务必按已验证的用户身份分别保存[缓存响应](https://docs.langchain.com/oss/python/langchain/mcp/connections.md#caching)，避免不同用户看到彼此的工具列表缓存。

## 另请参阅 {#see-also}

* [FastMCP OAuth 身份验证](https://gofastmcp.com/clients/auth/oauth)
* [FastMCP Bearer 令牌身份验证](https://gofastmcp.com/clients/auth/bearer)
* [FastMCP 机器到机器身份验证](https://gofastmcp.com/clients/auth/client-credentials)
* [FastMCP 客户端组](https://gofastmcp.com/clients/client-groups)：使用独立连接，按服务器验证身份。
* [FastMCP 服务器身份验证提供程序](https://gofastmcp.com/servers/auth/authentication)
* [MCP 授权规范](https://modelcontextprotocol.io/specification/draft/basic/authorization)
* [Agent Server 自定义身份验证](https://docs.langchain.com/langsmith/auth.md)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/auth.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
