---
title: "Connections"
titleZh: "MCP 连接"
source: https://docs.langchain.com/oss/python/langchain/mcp/connections
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# MCP 连接

> 了解 LangChain MCP 的连接生命周期、多服务器连接、部署扩展、协议代际及缓存。

> [!NOTE]
>
> `langchain.mcp` 命名空间要求 `langchain[mcp]>=1.4.0`，目前处于 Beta 阶段。API 可能变化。

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 建立 MCP 连接、发现工具，并返回可供智能体调用的 LangChain 工具。怎样传入服务器、适配器需要保持开启多久，取决于应用的结构。底层连接由 FastMCP 负责；本页介绍 LangChain 中的用法，传输和客户端细节请参阅所链接的 FastMCP 文档。

除非要连接多个服务器或部署大量并发运行，请优先使用[默认生命周期模式](#connection-lifecycle)。要了解单个目标可以采用哪些形式（URL、脚本路径、进程内服务器），请参阅[传输方式](https://docs.langchain.com/oss/python/langchain/mcp.md#transports)。

## 选择一种连接模式 {#choose-a-pattern}

从下列各表中分别选一行。服务器组织方式与连接持续时间互不依赖，可以自由组合。

**服务器组织方式**

| 需求 | 使用 | 参考 |
| - | - | - |
| 单个服务器 | URL、`Path` 或进程内目标 | [传输方式](https://docs.langchain.com/oss/python/langchain/mcp.md#transports) |
| 通过同一连接访问多个服务器 | 一个 `MCPConfig` 字典 | [MCPConfig](#one-aggregate-connection-with-mcpconfig) |
| 多个服务器各自需要身份验证、协议代际或连接池 | 一个 [`ClientGroup`](https://gofastmcp.com/clients/client-groups) | [ClientGroup](#independent-connections-with-clientgroup) |

**连接持续时间**

| 场景 | 模式 | 参考 |
| - | - | - |
| 脚本、Notebook 或大多数智能体 | 在 `async with` 中发现工具，然后退出 | [连接生命周期](#connection-lifecycle) |
| 一次运行中的多次工具调用共用一个会话 | 调用智能体时保持适配器开启 | [每次调用一个会话](#one-session-per-invocation) |
| 部署中有大量并发运行 | 每次运行单独发现工具，复用[共享连接池](#shared-connection-pool)和[缓存](#caching) | [扩展部署](#scale-a-deployment) |

## 连接生命周期 {#connection-lifecycle}

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 是异步上下文管理器。进入上下文时连接底层客户端，退出时释放连接。工具发现发生在上下文内部，但返回的工具保留对客户端的引用，退出上下文后仍可调用。

默认模式如下：发现工具，然后构建智能体。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter


async def build_agent(target):
    # Discover and build the agent inside the adapter's context. The tools hold
    # the client, so the agent stays usable after the context exits.
    async with MCPAdapter(target) as adapter:
        tools = await adapter.list_tools()
        return create_agent("claude-sonnet-5", tools)
```

不必在智能体的整个生命周期都保持适配器开启。除非需要[持续保留会话](#one-session-per-invocation)或[扩展部署](#scale-a-deployment)，否则优先选用这种模式。

### 每次调用一个会话 {#one-session-per-invocation}

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 返回的工具可重入：每次调用工具时，不论其他地方是否已经持有连接，工具都会进入客户端、执行 MCP 调用并在结束后释放。于是智能体每次运行中，每个工具调用都会打开一个会话并在返回后关闭，而不是在整个运行过程中保持会话。这样，可避免长时间运行的智能体在多次工具调用之间一直占用空闲连接，也使退出发现上下文后仍可调用工具。

如果想让多个工具调用共用一个持续开启的会话，请在调用智能体时保持适配器上下文开启。可重入客户端会复用现有连接，不会额外建立一个连接。

## 连接多个服务器 {#multiple-servers}

如果要让一个智能体调用来自多个服务器的工具，且单个聚合连接即可满足需求，请用 `MCPConfig`。如果需要各自独立的连接，例如不同的[协议代际](#protocol-eras)、[按服务器验证身份](https://docs.langchain.com/oss/python/langchain/mcp/auth.md#per-server-authentication)，或按客户端配置[共享连接池](#shared-connection-pool)，请用 `ClientGroup`。

### 使用 `MCPConfig` 建立单个聚合连接 {#one-aggregate-connection-with-mcpconfig}

向适配器传入 `MCPConfig` 字典，通过一个聚合端点连接多个服务器。FastMCP 将各工具所属服务器的配置键加在工具名称前。这样，即便两个服务器发布同名工具，传给模型的工具列表也能区分它们：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter

CONFIG = {
    "mcpServers": {
        "weather": {"command": "python", "args": ["/path/to/weather_server.py"]},
        "calc": {"command": "python", "args": ["/path/to/calc_server.py"]},
    }
}


async def fleet_agent(config):
    async with MCPAdapter(config) as adapter:
        # Every tool is prefixed with its config key (`weather_...`, `calc_...`),
        # so two servers exposing the same tool name stay distinguishable.
        tools = await adapter.list_tools()
        return create_agent("claude-sonnet-5", tools)
```

每个后端独立寻址，因此一组服务器可以混用传输方式，例如一个走 stdio，另一个走 HTTP。但 `MCPConfig` 中所有后端共用同一个协商出的[协议代际](#protocol-eras)。只要加入一台仅支持旧版协议的服务器，整组就会降级到旧版协议。

### 使用 `ClientGroup` 建立独立连接 {#independent-connections-with-clientgroup}

如果需要让每台服务器使用独立连接，请传入 [`ClientGroup`](https://gofastmcp.com/clients/client-groups)。各成员保有独立协商出的协议代际、身份验证和处理器。客户端组将调用路由回发布该工具的客户端，因此旧版服务器与新版服务器可以一起使用。它也按相同方式为工具划分命名空间，因此不同服务器的同名工具不会冲突：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastmcp.client import Client
from fastmcp.client.group import ClientGroup
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter


async def agent_from_group(legacy_url: str, modern_url: str):
    # One connection per server: a `ClientGroup` keeps each server on its own
    # negotiated protocol era, so a legacy and a modern server run side by side.
    # It also namespaces every tool as `{server}_{tool}`, so two servers exposing
    # the same tool name stay distinct.
    group = ClientGroup(
        {
            "weather": Client(legacy_url, mode="legacy"),
            "calc": Client(modern_url, mode="auto"),
        }
    )
    async with MCPAdapter(group) as adapter:
        tools = await adapter.list_tools()
        return create_agent("claude-sonnet-5", tools)
```

## 扩展部署 {#scale-a-deployment}

当一套部署要处理多次运行时，应在每次运行中单独发现工具，同时复用底层连接，避免每个请求都重新连接。把智能体建在 [`langgraph dev`](https://docs.langchain.com/oss/python/langgraph/local-server) 的图工厂中，让每次运行都拿到最新工具目录，再用[共享连接池](#shared-connection-pool)和[响应缓存](#caching)降低开销：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
SERVERS = {
    "weather": "http://localhost:8001/mcp",
    "calc": "http://localhost:8002/mcp",
}


async def make_graph():
    """Build an agent over an MCP fleet. Called once per run by `langgraph dev`."""
    config = {"mcpServers": {name: {"url": url} for name, url in SERVERS.items()}}
    # A long-lived deployment discovers per run, but reuses one HTTP connection
    # pool underneath. `cache_mode="use"` serves a cached tool list within the
    # server's TTL instead of re-listing on every run.
    async with MCPAdapter(config) as adapter:
        tools = await adapter.list_tools(cache_mode="use")
        return create_agent("claude-sonnet-5", tools)
```

> [!NOTE]
>
> 在 `langgraph dev` 的图工厂中，参数的类型注解与返回类型必须在运行时可导入，不能只在 `TYPE_CHECKING` 中导入。`langgraph-api` 会使用 `typing.get_type_hints()` 判断工厂类型。如果无法解析某个类型注解，它会注入配置字典，而不会注入运行时对象。

在 [Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 上，把该工厂注册在 `langgraph.json` 中，不要导出静态编译图。`list_tools()` 返回的工具在退出适配器上下文后仍可调用，所以大多数 MCP 场景发现工具后直接返回智能体即可。若需在一次运行前后管理资源清理，或使用 `execution_runtime` 在读取模式或状态时跳过昂贵的 MCP 操作，请使用[上下文管理器工厂](https://docs.langchain.com/langsmith/graph-rebuild.md#context-manager-factory)。

完整部署示例见[MCP 身份验证](https://docs.langchain.com/oss/python/langchain/mcp/auth.md#per-user-authentication)，其中包含为每位调用方签发令牌的按用户身份验证方式。

### 共享连接池 {#shared-connection-pool}

默认情况下，各 FastMCP 客户端管理自己的 HTTP 连接。当服务器数量或并发运行较多时，这就会产生许多独立连接池。若要共享一个连接池，请传入从同一传输层取用连接的 `httpx_client_factory`，让各客户端借用它，而不允许任何单独的客户端关闭它：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import httpx2
from fastmcp.client import Client
from fastmcp.client.group import ClientGroup
from fastmcp.client.transports import StreamableHttpTransport
from langchain.mcp import MCPAdapter

# One connection pool, shared by every server the deployment talks to.
_POOL = httpx2.AsyncHTTPTransport()


class _SharedPool(httpx2.AsyncBaseTransport):
    """Lend `_POOL` to each client without letting any client close it."""

    handle_async_request = _POOL.handle_async_request

    async def aclose(self) -> None: ...


def _client_factory(**kwargs: object) -> httpx2.AsyncClient:
    return httpx2.AsyncClient(transport=_SharedPool(), **kwargs)


async def load_over_shared_pool(servers: dict[str, str]) -> list:
    # Every client draws HTTP connections from the same pool, so a fleet of
    # servers does not each open its own.
    group = ClientGroup(
        {
            name: Client(
                StreamableHttpTransport(url, httpx_client_factory=_client_factory)
            )
            for name, url in servers.items()
        }
    )
    async with MCPAdapter(group) as adapter:
        return await adapter.list_tools()
```

每个客户端都从 `_POOL` 借用连接，因此整个部署只需为服务器组打开一组 HTTP 连接，而不是每台服务器各开一组。

## 缓存 {#caching}

FastMCP 可以缓存 `list_tools` 的结果，让重复发现工具时无需再经过一次网络往返。此功能需要显式启用，并且遵循服务器给出的缓存提示，因此只对公布这类提示的新版服务器生效。

`list_tools()` 的 `cache_mode` 参数决定发现工具时如何读取已配置的缓存：

* **`use`**（默认）：如果有缓存的工具列表，且未超过服务器提示的有效期（TTL），就返回该列表；否则重新获取并写入缓存。
* **`refresh`**：从服务器获取最新列表并更新缓存。
* **`bypass`**：完全跳过缓存。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
tools = await adapter.list_tools(cache_mode="refresh")
```

在客户端上通过 `Client(cache=...)` 配置缓存及按身份进行的隔离。若要跨多个部署副本共享存储，或按用户分隔响应缓存，请参阅 FastMCP 文档中的[响应缓存](https://gofastmcp.com/clients/client#response-caching)。

## 协议代际 {#protocol-eras}

MCP 更改了客户端与服务器协商各自支持能力的方式。**旧版**协议的每次连接都以 `initialize` 握手开始；**新版**（协议版本 `2026-07-28` 及以后）则通过探测服务器的 `server/discover` 端点发现支持的能力。FastMCP 为各连接协商协议代际，因此 LangChain 不必知道任何一台服务器使用的是哪个代际。

若要让一个智能体兼用不同协议代际的服务器工具，应为每台服务器设置独立连接，让其保留本机支持的最新代际。可以用 [`ClientGroup`](#independent-connections-with-clientgroup)，也可以给每个服务器单独使用一个适配器。预先构建的 `fastmcp.Client` 通过 `mode` 参数选择代际：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from fastmcp.client import Client


async def agent_across_eras(legacy_target, modern_target):
    # MCP has two protocol eras. FastMCP negotiates per connection, so a
    # separate adapter per server lets each keep the best era its own server
    # supports. `mode="legacy"` pins the handshake era; `mode="auto"` (the
    # default) negotiates the newest the server understands.
    legacy = Client(legacy_target, mode="legacy")
    modern = Client(modern_target, mode="auto")
    async with (
        MCPAdapter(legacy) as legacy_adapter,
        MCPAdapter(modern) as modern_adapter,
    ):
        tools = await legacy_adapter.list_tools() + await modern_adapter.list_tools()
        return create_agent("claude-sonnet-5", tools)
```

如果把两台服务器一起作为一个 `MCPConfig` 服务器组传入，就只会为整组协商一个协议代际，全部降级到任一成员所需的最旧代际。

完整协商规则参见 FastMCP 文档中的[协议协商](https://gofastmcp.com/clients/client#protocol-negotiation)。

## 另请参阅 {#see-also}

* [MCP 身份验证](https://docs.langchain.com/oss/python/langchain/mcp/auth.md)：Bearer 令牌、OAuth 及按用户分配的凭证。

* [本地运行 Agent Server](https://docs.langchain.com/oss/python/langgraph/local-server.md)：供长期运行部署使用的图工厂。

* [在运行时重建图](https://docs.langchain.com/langsmith/graph-rebuild.md)：Agent Server 的工厂形式，包括上下文管理器模式。

* [FastMCP 连接生命周期](https://gofastmcp.com/clients/client#connection-lifecycle)

* [MCP 配置格式](https://gofastmcp.com/integrations/mcp-json-configuration)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/connections.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
