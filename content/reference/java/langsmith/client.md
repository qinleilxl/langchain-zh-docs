---
title: 客户端
kind: module
source: https://reference.langchain.com/java/langsmith/client
status: translated
qualifiedName: langsmith.client
descriptionZh: LangSmith Java SDK 提供同步与异步客户端，用于调用 LangSmith API。客户端处理身份验证与重试，并提供访问各服务端点的入口。
version: 0.1.0
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

## 概览 {#section-overview}

LangSmith Java SDK 提供同步与异步客户端，用于调用 LangSmith API。客户端处理身份验证与重试，并提供访问各服务端点的入口。

### 配置 {#configuration}

可在程序中设置选项，也可通过环境变量配置客户端。固定版本还支持 Java 系统属性，同一项同时存在时以系统属性为准。

| 设置方法 | Java 系统属性 | 环境变量 | 固定版本默认值 |
| --- | --- | --- | --- |
| `apiKey` | `langchain.langsmithApiKey` | `LANGSMITH_API_KEY` | 未设置 |
| `tenantId` | `langchain.langsmithTenantId` | `LANGSMITH_TENANT_ID` | 未设置 |
| `bearerToken` | `langchain.langsmithBearerToken` | `LANGSMITH_BEARER_TOKEN` | 未设置 |
| `organizationId` | `langchain.langsmithOrganizationId` | `LANGSMITH_ORGANIZATION_ID` | 未设置 |
| `baseUrl` | `langchain.baseUrl` | `LANGCHAIN_BASE_URL` | `https://api.example.com`（占位地址） |

英文参考的客户端栏目把 `baseUrl` 列为 `LANGSMITH_ENDPOINT`，默认指向 `https://api.smith.langchain.com/`。固定版本的 `fromEnv()` 实际只读取上表所列的系统属性或环境变量；要访问托管服务，请明确配置对应的部署地址。

## 类 {#section-classes}

- [`LangsmithOkHttpClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/LangsmithOkHttpClient)：使用 OkHttp 作为底层传输，创建同步的 `LangsmithClient`。
- [`LangsmithOkHttpClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/LangsmithOkHttpClientAsync)：使用 OkHttp 作为底层传输，创建异步的 `LangsmithClientAsync`。
- [`ClientOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions)：保存 SDK 客户端的 HTTP、认证、重试、超时和响应校验配置。可以通过 `toBuilder()` 基于已有配置生成新的选项。
- [`RequestOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions)：设置单次 SDK 请求的响应校验和超时。未指定的选项由客户端默认值补齐。
- [`Timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout)：配置一次 HTTP 调用中建立连接、读写数据和完成整个调用的时限。

## 接口 {#section-interfaces}

- [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient)：以同步方式调用 LangSmith API。
- [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync)：以异步方式调用 LangSmith API。
