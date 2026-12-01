---
title: Builder
kind: class
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder
status: translated
qualifiedName: com.langchain.smith.client.okhttp.LangsmithOkHttpClient.Builder
descriptionZh: 构建使用 OkHttp 传输的同步 LangSmith 客户端。可以设置底层连接选项、请求配置和身份验证信息。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-client-okhttp/src/main/kotlin/com/langchain/smith/client/okhttp/LangsmithOkHttpClient.kt#L43
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

构建使用 OkHttp 传输的同步 LangSmith 客户端。可以设置底层连接选项、请求配置和身份验证信息。

## 签名

```java
public class Builder
```

## 方法

### 构建器方法

##### `proxy` {#member-proxy-0}

`public Builder proxy(Proxy proxy);`

设置底层 HTTP 客户端使用的代理。

##### `proxy` {#member-proxy-1}

`public Builder proxy(Optional<Proxy> proxy);`

设置底层 HTTP 客户端使用的代理。

##### `sslSocketFactory` {#member-sslSocketFactory-2}

`public Builder sslSocketFactory(SSLSocketFactory sslSocketFactory);`

指定用于建立 HTTPS 连接的套接字工厂。

##### `sslSocketFactory` {#member-sslSocketFactory-3}

`public Builder sslSocketFactory(Optional<SSLSocketFactory> sslSocketFactory);`

指定用于建立 HTTPS 连接的套接字工厂。

##### `trustManager` {#member-trustManager-4}

`public Builder trustManager(X509TrustManager trustManager);`

指定用于校验 HTTPS 连接信任链的信任管理器。

##### `trustManager` {#member-trustManager-5}

`public Builder trustManager(Optional<X509TrustManager> trustManager);`

指定用于校验 HTTPS 连接信任链的信任管理器。

##### `hostnameVerifier` {#member-hostnameVerifier-6}

`public Builder hostnameVerifier(HostnameVerifier hostnameVerifier);`

指定用于核对响应证书是否适用于请求主机名的验证器。

##### `hostnameVerifier` {#member-hostnameVerifier-7}

`public Builder hostnameVerifier(Optional<HostnameVerifier> hostnameVerifier);`

指定用于核对响应证书是否适用于请求主机名的验证器。

##### `checkJacksonVersionCompatibility` {#member-checkJacksonVersionCompatibility-8}

`public Builder checkJacksonVersionCompatibility(boolean checkJacksonVersionCompatibility);`

控制是否在发现运行时 Jackson 版本低于 SDK 支持的最低版本 2.13.4 时抛出异常。默认启用。关闭检查后，不能保证 SDK 能在不兼容的 Jackson 版本上正常运行。

##### `jsonMapper` {#member-jsonMapper-9}

`public Builder jsonMapper(JsonMapper jsonMapper);`

设置用于序列化和反序列化 JSON 的 Jackson 映射器。默认使用 SDK 的 `com.langchain.smith.core.jsonMapper`，通常无需覆盖。

##### `sleeper` {#member-sleeper-10}

`public Builder sleeper(Sleeper sleeper);`

设置重试等操作使用的等待机制。默认实际等待，测试时可以传入不阻塞的实现。配置对象会负责关闭该资源。

##### `clock` {#member-clock-11}

`public Builder clock(Clock clock);`

设置重试等计时操作使用的时钟。默认是 `Clock.systemUTC()`，测试时可以传入模拟时钟。

##### [`baseUrl`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/baseUrl) {#member-baseUrl-12}

`public Builder baseUrl(String baseUrl);`

设置每次请求使用的基础 URL。固定源码中的默认值是占位地址 `https://api.example.com`。访问 LangSmith 的托管服务时，请显式配置部署地址。

##### [`baseUrl`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/baseUrl) {#member-baseUrl-13}

`public Builder baseUrl(Optional<String> baseUrl);`

设置每次请求使用的基础 URL。固定源码中的默认值是占位地址 `https://api.example.com`。访问 LangSmith 的托管服务时，请显式配置部署地址。

##### `responseValidation` {#member-responseValidation-14}

`public Builder responseValidation(boolean responseValidation);`

设置是否在返回响应之前调用 `validate()` 校验响应。客户端默认不做预先校验，只在相关字段被访问时验证。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/timeout) {#member-timeout-15}

`public Builder timeout(Timeout timeout);`

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/timeout) {#member-timeout-16}

`public Builder timeout(Duration timeout);`

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

##### [`maxRetries`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/maxRetries) {#member-maxRetries-17}

`public Builder maxRetries(int maxRetries);`

请求失败后按短暂的指数退避间隔重试。默认最多重试两次。可重试的错误包括网络连接错误，以及 HTTP 408（请求超时）、409（冲突）、429（请求过多）和 5xx（服务端错误）。API 也可以明确要求重试或不重试。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/apiKey) {#member-apiKey-18}

`public Builder apiKey(String apiKey);`

设置请求使用的 API 密钥。非空值作为 `X-API-Key` 请求标头发送。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/apiKey) {#member-apiKey-19}

`public Builder apiKey(Optional<String> apiKey);`

设置请求使用的 API 密钥。非空值作为 `X-API-Key` 请求标头发送。

##### `tenantId` {#member-tenantId-20}

`public Builder tenantId(String tenantId);`

设置请求的租户 ID。非空值作为 `X-Tenant-Id` 请求标头发送。

##### `tenantId` {#member-tenantId-21}

`public Builder tenantId(Optional<String> tenantId);`

设置请求的租户 ID。非空值作为 `X-Tenant-Id` 请求标头发送。

##### `bearerToken` {#member-bearerToken-22}

`public Builder bearerToken(String bearerToken);`

设置用于界面身份验证的 Bearer 令牌。使用令牌时还须指定租户 ID；对于组织级 API，则指定组织 ID。

##### `bearerToken` {#member-bearerToken-23}

`public Builder bearerToken(Optional<String> bearerToken);`

设置用于界面身份验证的 Bearer 令牌。使用令牌时还须指定租户 ID；对于组织级 API，则指定组织 ID。

##### `organizationId` {#member-organizationId-24}

`public Builder organizationId(String organizationId);`

设置请求所属的组织 ID。非空值作为 `X-Organization-Id` 请求标头发送。

##### `organizationId` {#member-organizationId-25}

`public Builder organizationId(Optional<String> organizationId);`

设置请求所属的组织 ID。非空值作为 `X-Organization-Id` 请求标头发送。

##### `headers` {#member-headers-26}

`public Builder headers(Headers headers);`

替换构建器中的 HTTP 请求标头配置。

##### `headers` {#member-headers-27}

`public Builder headers(Map<String, Iterable<String>> headers);`

替换构建器中的 HTTP 请求标头配置。

##### `putHeader` {#member-putHeader-28}

`public Builder putHeader(String name, String value);`

向指定 HTTP 请求标头追加一个值。

##### `putHeaders` {#member-putHeaders-29}

`public Builder putHeaders(String name, Iterable<String> values);`

向指定 HTTP 请求标头追加多个值。

##### `putAllHeaders` {#member-putAllHeaders-30}

`public Builder putAllHeaders(Headers headers);`

追加给定集合中的所有 HTTP 请求标头。

##### `putAllHeaders` {#member-putAllHeaders-31}

`public Builder putAllHeaders(Map<String, Iterable<String>> headers);`

追加给定集合中的所有 HTTP 请求标头。

##### `replaceHeaders` {#member-replaceHeaders-32}

`public Builder replaceHeaders(String name, String value);`

替换指定 HTTP 请求标头的现有值。

##### `replaceHeaders` {#member-replaceHeaders-33}

`public Builder replaceHeaders(String name, Iterable<String> values);`

替换指定 HTTP 请求标头的现有值。

##### `replaceAllHeaders` {#member-replaceAllHeaders-34}

`public Builder replaceAllHeaders(Headers headers);`

用给定集合中的值替换同名的 HTTP 请求标头。

##### `replaceAllHeaders` {#member-replaceAllHeaders-35}

`public Builder replaceAllHeaders(Map<String, Iterable<String>> headers);`

用给定集合中的值替换同名的 HTTP 请求标头。

##### `removeHeaders` {#member-removeHeaders-36}

`public Builder removeHeaders(String name);`

移除指定名称的 HTTP 请求标头。

##### `removeAllHeaders` {#member-removeAllHeaders-37}

`public Builder removeAllHeaders(Set<String> names);`

移除名称位于给定集合中的 HTTP 请求标头。

##### `queryParams` {#member-queryParams-38}

`public Builder queryParams(QueryParams queryParams);`

替换构建器中的 URL 查询参数配置。

##### `queryParams` {#member-queryParams-39}

`public Builder queryParams(Map<String, Iterable<String>> queryParams);`

替换构建器中的 URL 查询参数配置。

##### `putQueryParam` {#member-putQueryParam-40}

`public Builder putQueryParam(String key, String value);`

向指定 URL 查询参数追加一个值。

##### `putQueryParams` {#member-putQueryParams-41}

`public Builder putQueryParams(String key, Iterable<String> values);`

向指定 URL 查询参数追加多个值。

##### `putAllQueryParams` {#member-putAllQueryParams-42}

`public Builder putAllQueryParams(QueryParams queryParams);`

追加给定集合中的所有 URL 查询参数。

##### `putAllQueryParams` {#member-putAllQueryParams-43}

`public Builder putAllQueryParams(Map<String, Iterable<String>> queryParams);`

追加给定集合中的所有 URL 查询参数。

##### `replaceQueryParams` {#member-replaceQueryParams-44}

`public Builder replaceQueryParams(String key, String value);`

替换指定 URL 查询参数的现有值。

##### `replaceQueryParams` {#member-replaceQueryParams-45}

`public Builder replaceQueryParams(String key, Iterable<String> values);`

替换指定 URL 查询参数的现有值。

##### `replaceAllQueryParams` {#member-replaceAllQueryParams-46}

`public Builder replaceAllQueryParams(QueryParams queryParams);`

用给定集合中的值替换同名的 URL 查询参数。

##### `replaceAllQueryParams` {#member-replaceAllQueryParams-47}

`public Builder replaceAllQueryParams(Map<String, Iterable<String>> queryParams);`

用给定集合中的值替换同名的 URL 查询参数。

##### `removeQueryParams` {#member-removeQueryParams-48}

`public Builder removeQueryParams(String key);`

移除指定名称的 URL 查询参数。

##### `removeAllQueryParams` {#member-removeAllQueryParams-49}

`public Builder removeAllQueryParams(Set<String> keys);`

移除名称位于给定集合中的 URL 查询参数。

##### [`fromEnv`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/fromEnv) {#member-fromEnv-50}

`public Builder fromEnv();`

使用 Java 系统属性和环境变量读取配置。若同一项的两种来源都存在，系统属性优先。

| 设置方法 | Java 系统属性 | 环境变量 | 固定版本默认值 |
| --- | --- | --- | --- |
| `apiKey` | `langchain.langsmithApiKey` | `LANGSMITH_API_KEY` | 未设置 |
| `tenantId` | `langchain.langsmithTenantId` | `LANGSMITH_TENANT_ID` | 未设置 |
| `bearerToken` | `langchain.langsmithBearerToken` | `LANGSMITH_BEARER_TOKEN` | 未设置 |
| `organizationId` | `langchain.langsmithOrganizationId` | `LANGSMITH_ORGANIZATION_ID` | 未设置 |
| `baseUrl` | `langchain.baseUrl` | `LANGCHAIN_BASE_URL` | `https://api.example.com`（占位地址） |

英文参考的客户端栏目把 `baseUrl` 列为 `LANGSMITH_ENDPOINT`，默认指向 `https://api.smith.langchain.com/`。固定版本的 `fromEnv()` 实际只读取上表所列的系统属性或环境变量；要访问托管服务，请明确配置对应的部署地址。


##### [`build`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/build) {#member-build-51}

`public LangsmithClient build();`

构建实例。随后修改构建器，不会改变已经返回的实例。
