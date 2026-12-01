---
title: "Authentication"
titleZh: "MCP 身份验证"
source: https://docs.langchain.com/oss/javascript/langchain/mcp/auth
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# MCP 身份验证

> 在 LangChain 中，使用 Bearer 令牌、OAuth 2.1 或按用户提供凭据，为 MCP 连接进行身份验证。

大多数远程 MCP 服务器都要求进行身份验证。`servers` 中的每台 HTTP 或 SSE 服务器都可以指定自己的 `authProvider` 和 `headers`。`MCPAdapter` 将提供器对象原样交给 MCP SDK 的传输层，并在每次请求中发送请求头。stdio 服务器不接受这两项配置。对于由应用管理的凭据，请使用[请求头或令牌提供器](#bearer-token)；如果使用 OAuth 2.1，则用 [OAuth 客户端提供器](#oauth-authentication)。需要让每次运行以调用者的身份访问服务器时，请使用[按用户进行身份验证](#per-user-authentication)。

> [!NOTE]
>
> 本页要求 `@langchain/mcp-adapters` 2.0 或更高版本。如果从 1.x 升级，请参阅[迁移指南](https://docs.langchain.com/oss/javascript/migrate/langchain-mcp-adapters.md#authentication)。

## Bearer 令牌 {#bearer-token}

使用固定 API 密钥时，发送静态 `Authorization` 请求头。如果令牌由你的应用签发或轮换，请将 `AuthProvider`（`{ token, onUnauthorized? }`）作为 `authProvider` 传入。

此示例使用应用提供的 `tokenStore`。实现 `current()` 来读取令牌，实现 `refresh()` 来保存更新的令牌并报告是否成功。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter, UnauthorizedError } from "@langchain/mcp-adapters";

const adapter = new MCPAdapter({
  servers: {
    // A fixed API key, sent as a header.
    search: {
      url: "https://search.example.com/mcp",
      headers: { Authorization: `Bearer ${process.env.SEARCH_API_KEY}` },
    },
    // A token your app issues and rotates.
    crm: {
      url: "https://crm.example.com/mcp",
      authProvider: {
        token: async () => tokenStore.current(),
        onUnauthorized: async () => {
          // Throw when no newer token exists: over SSE, the SDK calls this
          // again every time a reconnect is rejected.
          if (!(await tokenStore.refresh())) {
            throw new UnauthorizedError("No newer token for the CRM server");
          }
        },
      },
    },
  },
});
```

* **`token()`**：每次请求前运行，返回当前令牌。
* **`onUnauthorized()`**：可选。收到 401 后、重试请求前运行，请求只重试一次。通过 SSE 连接时，每次重连被拒绝，SDK 都会再次调用它，没有次数上限。如果没有更新的令牌，请抛出 `UnauthorizedError`。

如果未提供 `onUnauthorized`，收到 401 时连接会失败，并抛出 SDK 的 `UnauthorizedError`。请参阅[处理身份验证错误](#handle-authentication-errors)。

每台命名服务器都建立独立的连接，所以同一适配器中的服务器分别进行身份验证，如此示例中的两台服务器所示。

适配器重新导出了 `AuthProvider` 和 `OAuthClientProvider` 类型，因此无需导入 SDK 即可为提供器指定类型。

## OAuth 身份验证 {#oauth-authentication}

OAuth 允许用户授权应用访问 MCP 服务器。将 `OAuthClientProvider` 作为 `authProvider` 传入。SDK 负责发现、客户端注册、授权码交换和令牌刷新；应用负责提供器的存储、浏览器重定向和回调处理程序。

将 `@modelcontextprotocol/client` 2.2.0 或更高版本添加为直接依赖项。适配器依赖相同的版本范围，所以应用和适配器可共享一份 SDK。回调用的传输类以及 `SdkHttpError` 和 `SseError` 都来自此 SDK。请按 SDK 的 [OAuth 客户端指南](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/clients/oauth.md)实现提供器。将其 `redirectUrl` 指向你的回调路由，并保存客户端信息、令牌、PKCE 验证器和发现状态。还要实现 `invalidateCredentials()`，以便刷新凭据被拒绝时重新登录。

按用户和 MCP 服务器分别隔离提供器及其存储。下面的示例还将每次待完成的登录绑定到已验证身份的应用会话。请从应用的会话中间件读取用户 ID 和会话 ID，切勿从回调查询参数读取。

下面的 `createMcpSession()` 辅助函数将这几个步骤串联起来：

1. 调用 `listTools()` 发现工具。如果需要登录，则将用户的浏览器重定向到返回的 `authorizationUrl`。
2. 在回调路由中，对同一会话调用 `completeLogin()`。它会先核对调用者并消耗待处理的 `state`，再交换授权码。
3. 使用返回的工具。授权码交换完成后，辅助函数会用已保存的令牌重新进行发现。

> [accordion] 会话辅助函数
>
> 此示例将待处理的登录状态保存在单个 Node.js 进程中。如果要支持多进程或重启，请使用带过期时间的共享存储。检查状态、用户、会话和服务器，并在一次原子操作中消耗这条记录。SDK 不会验证 `state`。
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { randomUUID } from "node:crypto";
> import {
>   MCPAdapter,
>   MCPClientError,
>   UnauthorizedError,
>   type OAuthClientProvider,
> } from "@langchain/mcp-adapters";
> import { StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
>
> function createMcpSession(
>   serverUrl: string,
>   userId: string,
>   sessionId: string,
>   authProvider: OAuthClientProvider,
> ) {
>   let pendingState: string | undefined;
>   let authorizationUrl: URL | undefined;
>
>   authProvider.state = () => (pendingState = randomUUID());
>   authProvider.redirectToAuthorization = (url) => {
>     authorizationUrl = url;
>   };
>
>   const adapter = new MCPAdapter({
>     servers: { crm: { url: serverUrl, authProvider } },
>   });
>
>   function causedByUnauthorized(error: unknown): boolean {
>     // Discovery wraps UnauthorizedError in MCPClientError, and wraps it
>     // again when an HTTP connection falls back to SSE. Walk a few hops.
>     let current: unknown = error;
>     for (let depth = 0; depth <= 3; depth += 1) {
>       if (UnauthorizedError.isInstance(current)) return true;
>       if (!(current instanceof Error)) return false;
>       current = current.cause;
>     }
>     return false;
>   }
>
>   async function listTools() {
>     // Reuse the pending login instead of starting another redirect.
>     if (authorizationUrl) return { authorizationUrl };
>     try {
>       return { tools: await adapter.listTools() };
>     } catch (error) {
>       if (
>         MCPClientError.isInstance(error) &&
>         causedByUnauthorized(error) &&
>         authorizationUrl
>       ) {
>         return { authorizationUrl };
>       }
>       throw error;
>     }
>   }
>
>   async function completeLogin(
>     callbackUrl: URL,
>     callbackUserId: string,
>     callbackSessionId: string,
>   ) {
>     const params = callbackUrl.searchParams;
>     if (
>       callbackUserId !== userId ||
>       callbackSessionId !== sessionId ||
>       !pendingState ||
>       params.get("state") !== pendingState
>     ) {
>       throw new Error("Invalid OAuth callback");
>     }
>     // No await between checking and consuming state: only one callback wins.
>     pendingState = undefined;
>
>     const transport = new StreamableHTTPClientTransport(new URL(serverUrl), {
>       authProvider,
>     });
>     try {
>       await transport.finishAuth(params);
>     } catch {
>       // SDK errors can contain text supplied by the authorization server.
>       throw new Error("OAuth login failed");
>     } finally {
>       authorizationUrl = undefined;
>       await transport.close();
>     }
>     return listTools();
>   }
>
>   return { listTools, completeLogin, close: () => adapter.close() };
> }
> ```

要开始发现，请传入提供器和已经验证的调用者身份：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const crm = createMcpSession(
  "https://crm.example.com/mcp",
  userId,
  sessionId,
  authProvider,
);
const result = await crm.listTools();
// If result.authorizationUrl is present, redirect the browser there.
// Otherwise, pass result.tools to your agent.
```

在回调完成前，请让该应用会话可以访问 `crm`。不要与另一个会话共用此提供器。

### 完成重定向 {#complete-the-redirect}

用户登录后，授权服务器会重定向到提供器的 `redirectUrl`。在该路由中，取回同一个 `crm` 实例及调用者已核实的用户 ID 和会话 ID，然后完成登录：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const result = await crm.completeLogin(new URL(req.url, "http://localhost"), userId, sessionId);
// The helper exchanges the code and retries discovery using saved tokens.
// Pass result.tools to your agent, or redirect if another login is required.
```

辅助函数将完整的查询参数传给 `finishAuth()`，以便 SDK 验证授权服务器的 `iss` 参数。如果 `state` 缺失、不匹配或已被使用，辅助函数会在授权码交换前拒绝请求。使用工具期间保持适配器开启，在应用会话结束时调用 `await crm.close()`。

如果服务器配置了 `transport: "sse"`，请在回调辅助函数中使用 `SSEClientTransport`。对于没有用户参与的机器间访问，请使用 SDK 的 `ClientCredentialsProvider`，无需通过浏览器登录。

## 处理身份验证错误 {#handle-authentication-errors}

因凭据问题而被拒绝的连接会抛出 `MCPClientError`。SDK 错误在它的 `cause` 链中下一层；如果 HTTP 连接回退到 SSE，则在下两层。此示例沿链检查数层，并根据以下任一原因处理 HTTP 身份验证失败：

* **`UnauthorizedError`**：SDK 无法自行恢复。需要通过 OAuth 登录，或令牌提供器没有实现 `onUnauthorized`。
* **HTTP 401**（`status: 401` 的 `SdkHttpError`，或 SSE 连接中 `code: 401` 的 `SseError`）：服务器拒绝了凭据，或未收到凭据。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPClientError, UnauthorizedError } from "@langchain/mcp-adapters";
import { SdkHttpError, SseError } from "@modelcontextprotocol/client";

function authFailure(error: unknown): "login" | "rejected" | undefined {
  if (!MCPClientError.isInstance(error)) return undefined;

  let current: unknown = error;
  for (let depth = 0; depth <= 3; depth += 1) {
    if (UnauthorizedError.isInstance(current)) return "login";
    if (SdkHttpError.isInstance(current) && current.status === 401)
      return "rejected";
    if (SseError.isInstance(current) && current.code === 401)
      return "rejected";
    if (!(current instanceof Error)) return undefined;
    current = current.cause;
  }
  return undefined;
}
```

适配器重新导出了 `UnauthorizedError`。从 `@modelcontextprotocol/client` 导入 `SdkHttpError` 和 `SseError`。`MCPClientError` 的消息包含 SDK 的错误文本，建议只记入日志，不直接展示给用户。

如果服务器在工具调用期间拒绝凭据，工具会以 `ToolException` 失败。在 `createAgent` 中，模型会收到一条错误消息，运行则会继续。

即使 `onConnectionError` 设置为跳过出错的服务器，如果失败由 `UnauthorizedError` 或 HTTP 401 引起，下次发现仍会重试。之后登录即可恢复，无需重新创建适配器。`token()` 或 `onUnauthorized()` 抛出的其他错误（例如令牌存储请求失败）不算身份验证失败。如果 `onConnectionError` 因这类错误跳过连接，该连接会继续被跳过，直到调用 `close()` 清除标记。

## 请求头优先级 {#header-precedence}

提供器一旦获取到令牌，就会替换已配置的 `Authorization` 请求头。此前仍会发送该请求头，所以可以先使用静态 API 密钥，再回退到 OAuth。

SDK 不仅会向 MCP 服务器发送静态 `Authorization` 请求头，也会将它转发给授权服务器的发现、注册和令牌端点。如果 OAuth 提供器的授权服务器不同源，请勿同时配置保密的 API 密钥。

## 按用户进行身份验证 {#per-user-authentication}

部署时，每次运行都应以启动它的用户身份访问 MCP 服务器，避免共用同一份凭据。请在 `listTools()`、`listToolsets()`、`getClient()` 或资源相关方法（`listResources()`、`listResourceTemplates()` 和 `readResource()`）的选项中传入 `authProvider` 或 `headers`：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { MCPAdapter, type AuthProvider } from "@langchain/mcp-adapters";

// A single-server adapter, because each user brings a different credential.
const crm = new MCPAdapter({
  servers: { crm: { url: "https://crm.example.com/mcp" } },
});

// Reuse one provider object per user: each object opens its own connection.
const providers = new Map<string, AuthProvider>();

function providerFor(userId: string): AuthProvider {
  let provider = providers.get(userId);
  if (!provider) {
    provider = { token: async () => tokenFor(userId) };
    providers.set(userId, provider);
  }
  return provider;
}

const tools = await crm.listTools(["crm"], {
  authProvider: providerFor(userId),
});
```

本例需要实现 `tokenFor(userId)`，为已验证身份的用户获取令牌。

返回的工具会通过该用户的连接调用服务器。方法级身份验证遵循以下规则：

* **适配器级覆盖**：方法选项中的 `authProvider` 或 `headers` 对适配器持有的所有 HTTP 和 SSE 服务器生效，而不仅仅是指定的服务器。如果不同用户需要不同的凭据，请使用只连接一台服务器的适配器。
* **请求头优先级**：服务器配置中的请求头优先于方法级的同名请求头，名称不区分大小写。按用户传入 `Authorization` 请求头时，请在服务器配置中省略该请求头。提供器的令牌仍优先于这两处的请求头。
* **每个提供器对象独占连接**：每个独立的提供器对象都会建立一个连接，并保持到 `close()` 为止。请为每位用户复用同一个提供器对象，避免每次调用时重新创建。
* **目录隔离**：工具目录在缓存中以提供器对象和请求头为键，这样用户就不会收到他人的工具列表。如果同一个提供器对象对应的账号发生变化，请重新创建适配器。

请从传入的请求中识别用户，例如使用 Agent Server 的[自定义身份验证处理程序](https://docs.langchain.com/langsmith/auth.md)。

## 另请参阅 {#see-also}

* [迁移到 `@langchain/mcp-adapters` 2.0](https://docs.langchain.com/oss/javascript/migrate/langchain-mcp-adapters)
* [MCP 授权规范](https://modelcontextprotocol.io/specification/draft/basic/authorization)
* [MCP TypeScript SDK OAuth 客户端指南](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/clients/oauth.md)
* [Agent Server 自定义身份验证](https://docs.langchain.com/langsmith/auth.md)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/auth.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
