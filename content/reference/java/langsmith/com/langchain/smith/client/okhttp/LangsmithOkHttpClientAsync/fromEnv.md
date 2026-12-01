---
title: fromEnv
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/LangsmithOkHttpClientAsync/fromEnv
status: translated
qualifiedName: com.langchain.smith.client.okhttp.LangsmithOkHttpClientAsync.fromEnv
descriptionZh: 根据系统属性和环境变量创建异步客户端。若两种来源都设置了同一项，系统属性优先。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-client-okhttp/src/main/kotlin/com/langchain/smith/client/okhttp/LangsmithOkHttpClientAsync.kt#L40
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

根据系统属性和环境变量创建异步客户端。若两种来源都设置了同一项，系统属性优先。

所属：[`LangsmithOkHttpClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/LangsmithOkHttpClientAsync)。

## 签名

```java
public static LangsmithClientAsync fromEnv();
```

## 配置来源

| 设置方法 | Java 系统属性 | 环境变量 | 固定版本默认值 |
| --- | --- | --- | --- |
| `apiKey` | `langchain.langsmithApiKey` | `LANGSMITH_API_KEY` | 未设置 |
| `tenantId` | `langchain.langsmithTenantId` | `LANGSMITH_TENANT_ID` | 未设置 |
| `bearerToken` | `langchain.langsmithBearerToken` | `LANGSMITH_BEARER_TOKEN` | 未设置 |
| `organizationId` | `langchain.langsmithOrganizationId` | `LANGSMITH_ORGANIZATION_ID` | 未设置 |
| `baseUrl` | `langchain.baseUrl` | `LANGCHAIN_BASE_URL` | `https://api.example.com`（占位地址） |

英文参考的客户端栏目把 `baseUrl` 列为 `LANGSMITH_ENDPOINT`，默认指向 `https://api.smith.langchain.com/`。固定版本的 `fromEnv()` 实际只读取上表所列的系统属性或环境变量；要访问托管服务，请明确配置对应的部署地址。

## 返回值

返回 `LangsmithClientAsync`。
