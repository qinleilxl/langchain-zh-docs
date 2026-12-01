---
title: ClientOptions
kind: class
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions
status: translated
qualifiedName: com.langchain.smith.core.ClientOptions
descriptionZh: 保存 SDK 客户端的 HTTP、认证、重试、超时和响应校验配置。可以通过 toBuilder() 基于已有配置生成新的选项。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/ClientOptions.kt#L16
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

保存 SDK 客户端的 HTTP、认证、重试、超时和响应校验配置。可以通过 `toBuilder()` 基于已有配置生成新的选项。

使用构建器时必须先提供 `httpClient`。要采用 SDK 自带的 OkHttp 传输，可以改用 [`LangsmithOkHttpClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/LangsmithOkHttpClient) 或 [`LangsmithOkHttpClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/LangsmithOkHttpClientAsync) 来创建客户端。

## 签名

```java
public class ClientOptions
```

## 属性

##### `httpClient` {#member-httpClient-0}

`public HttpClient httpClient();`

设置 SDK 使用的 HTTP 客户端。可使用 `langsmith-java-client-okhttp` 提供的实现，也可以实现 SDK 自己的 `HttpClient` 接口。配置对象负责关闭传入的客户端。

##### `checkJacksonVersionCompatibility` {#member-checkJacksonVersionCompatibility-1}

`public boolean checkJacksonVersionCompatibility();`

控制是否在发现运行时 Jackson 版本低于 SDK 支持的最低版本 2.13.4 时抛出异常。默认启用。关闭检查后，不能保证 SDK 能在不兼容的 Jackson 版本上正常运行。

##### `jsonMapper` {#member-jsonMapper-2}

`public JsonMapper jsonMapper();`

设置用于序列化和反序列化 JSON 的 Jackson 映射器。默认使用 SDK 的 `com.langchain.smith.core.jsonMapper`，通常无需覆盖。

##### `sleeper` {#member-sleeper-3}

`public Sleeper sleeper();`

设置重试等操作使用的等待机制。默认实际等待，测试时可以传入不阻塞的实现。配置对象会负责关闭该资源。

##### `clock` {#member-clock-4}

`public Clock clock();`

读取重试等计时操作所用的时钟。

##### `headers` {#member-headers-5}

`public Headers headers();`

请求所用的 HTTP 标头。

##### `queryParams` {#member-queryParams-6}

`public QueryParams queryParams();`

请求所用的 URL 查询参数。

##### `responseValidation` {#member-responseValidation-7}

`public boolean responseValidation();`

设置是否在返回响应之前调用 `validate()` 校验响应。客户端默认不做预先校验，只在相关字段被访问时验证。

##### `timeout` {#member-timeout-8}

`public Timeout timeout();`

读取当前 HTTP 客户端各阶段的默认超时配置。

##### `maxRetries` {#member-maxRetries-9}

`public int maxRetries();`

请求失败后按短暂的指数退避间隔重试。默认最多重试两次。可重试的错误包括网络连接错误，以及 HTTP 408（请求超时）、409（冲突）、429（请求过多）和 5xx（服务端错误）。API 也可以明确要求重试或不重试。

### 公开方法

##### [`baseUrl`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/baseUrl) {#member-baseUrl-0}

`public String baseUrl();`

返回每次请求使用的基础 URL。固定源码中的默认值是占位地址 `https://api.example.com`。访问 LangSmith 的托管服务时，请显式配置部署地址。

##### [`apiKey`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/apiKey) {#member-apiKey-1}

`public Optional<String> apiKey();`

读取已配置的 API 密钥；未设置时返回空的 `Optional`。

##### `tenantId` {#member-tenantId-2}

`public Optional<String> tenantId();`

读取已配置的租户 ID；未设置时返回空的 `Optional`。

##### `bearerToken` {#member-bearerToken-3}

`public Optional<String> bearerToken();`

读取已配置的 Bearer 令牌；未设置时返回空的 `Optional`。

##### `organizationId` {#member-organizationId-4}

`public Optional<String> organizationId();`

读取已配置的组织 ID；未设置时返回空的 `Optional`。

##### [`toBuilder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/toBuilder) {#member-toBuilder-5}

`public Builder toBuilder();`

返回根据当前配置初始化的可修改构建器。

##### [`builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/builder) {#member-builder-6}

`public static Builder builder();`

返回用于构造该类型的可修改构建器。 构建前必须设置以下字段：

```java
.httpClient()
```

##### `fromEnv` {#member-fromEnv-7}

`public static ClientOptions fromEnv();`

从系统属性和环境变量读取 SDK 选项后直接构建对象。固定版本的此方法不会注入必需的 `httpClient`。请使用构建器先提供 `HttpClient`，或使用 OkHttp 客户端工厂。

### 构建器方法

##### [`httpClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/httpClient) {#member-httpClient-8}

`public Builder httpClient(HttpClient httpClient);`

设置 SDK 使用的 HTTP 客户端。可使用 `langsmith-java-client-okhttp` 提供的实现，也可以实现 SDK 自己的 `HttpClient` 接口。配置对象负责关闭传入的客户端。

##### `checkJacksonVersionCompatibility` {#member-checkJacksonVersionCompatibility-9}

`public Builder checkJacksonVersionCompatibility(boolean checkJacksonVersionCompatibility);`

控制是否在发现运行时 Jackson 版本低于 SDK 支持的最低版本 2.13.4 时抛出异常。默认启用。关闭检查后，不能保证 SDK 能在不兼容的 Jackson 版本上正常运行。

##### `jsonMapper` {#member-jsonMapper-10}

`public Builder jsonMapper(JsonMapper jsonMapper);`

设置用于序列化和反序列化 JSON 的 Jackson 映射器。默认使用 SDK 的 `com.langchain.smith.core.jsonMapper`，通常无需覆盖。

##### `sleeper` {#member-sleeper-11}

`public Builder sleeper(Sleeper sleeper);`

设置重试等操作使用的等待机制。默认实际等待，测试时可以传入不阻塞的实现。配置对象会负责关闭该资源。

##### `clock` {#member-clock-12}

`public Builder clock(Clock clock);`

设置重试等计时操作使用的时钟。默认是 `Clock.systemUTC()`，测试时可以传入模拟时钟。

##### `baseUrl` {#member-baseUrl-13}

`public Builder baseUrl(String baseUrl);`

设置每次请求使用的基础 URL。固定源码中的默认值是占位地址 `https://api.example.com`。访问 LangSmith 的托管服务时，请显式配置部署地址。

##### `baseUrl` {#member-baseUrl-14}

`public Builder baseUrl(Optional<String> baseUrl);`

设置每次请求使用的基础 URL。固定源码中的默认值是占位地址 `https://api.example.com`。访问 LangSmith 的托管服务时，请显式配置部署地址。

##### `responseValidation` {#member-responseValidation-15}

`public Builder responseValidation(boolean responseValidation);`

设置是否在返回响应之前调用 `validate()` 校验响应。客户端默认不做预先校验，只在相关字段被访问时验证。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/timeout) {#member-timeout-16}

`public Builder timeout(Timeout timeout);`

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/timeout) {#member-timeout-17}

`public Builder timeout(Duration timeout);`

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

##### [`maxRetries`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/maxRetries) {#member-maxRetries-18}

`public Builder maxRetries(int maxRetries);`

请求失败后按短暂的指数退避间隔重试。默认最多重试两次。可重试的错误包括网络连接错误，以及 HTTP 408（请求超时）、409（冲突）、429（请求过多）和 5xx（服务端错误）。API 也可以明确要求重试或不重试。

##### `apiKey` {#member-apiKey-19}

`public Builder apiKey(String apiKey);`

设置请求使用的 API 密钥。非空值作为 `X-API-Key` 请求标头发送。

##### `apiKey` {#member-apiKey-20}

`public Builder apiKey(Optional<String> apiKey);`

设置请求使用的 API 密钥。非空值作为 `X-API-Key` 请求标头发送。

##### `tenantId` {#member-tenantId-21}

`public Builder tenantId(String tenantId);`

设置请求的租户 ID。非空值作为 `X-Tenant-Id` 请求标头发送。

##### `tenantId` {#member-tenantId-22}

`public Builder tenantId(Optional<String> tenantId);`

设置请求的租户 ID。非空值作为 `X-Tenant-Id` 请求标头发送。

##### `bearerToken` {#member-bearerToken-23}

`public Builder bearerToken(String bearerToken);`

设置用于界面身份验证的 Bearer 令牌。使用令牌时还须指定租户 ID；对于组织级 API，则指定组织 ID。

##### `bearerToken` {#member-bearerToken-24}

`public Builder bearerToken(Optional<String> bearerToken);`

设置用于界面身份验证的 Bearer 令牌。使用令牌时还须指定租户 ID；对于组织级 API，则指定组织 ID。

##### `organizationId` {#member-organizationId-25}

`public Builder organizationId(String organizationId);`

设置请求所属的组织 ID。非空值作为 `X-Organization-Id` 请求标头发送。

##### `organizationId` {#member-organizationId-26}

`public Builder organizationId(Optional<String> organizationId);`

设置请求所属的组织 ID。非空值作为 `X-Organization-Id` 请求标头发送。

##### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/headers) {#member-headers-27}

`public Builder headers(Headers headers);`

替换构建器中的 HTTP 请求标头配置。

##### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/headers) {#member-headers-28}

`public Builder headers(Map<String, Iterable<String>> headers);`

替换构建器中的 HTTP 请求标头配置。

##### `putHeader` {#member-putHeader-29}

`public Builder putHeader(String name, String value);`

向指定 HTTP 请求标头追加一个值。

##### `putHeaders` {#member-putHeaders-30}

`public Builder putHeaders(String name, Iterable<String> values);`

向指定 HTTP 请求标头追加多个值。

##### `putAllHeaders` {#member-putAllHeaders-31}

`public Builder putAllHeaders(Headers headers);`

追加给定集合中的所有 HTTP 请求标头。

##### `putAllHeaders` {#member-putAllHeaders-32}

`public Builder putAllHeaders(Map<String, Iterable<String>> headers);`

追加给定集合中的所有 HTTP 请求标头。

##### `replaceHeaders` {#member-replaceHeaders-33}

`public Builder replaceHeaders(String name, String value);`

替换指定 HTTP 请求标头的现有值。

##### `replaceHeaders` {#member-replaceHeaders-34}

`public Builder replaceHeaders(String name, Iterable<String> values);`

替换指定 HTTP 请求标头的现有值。

##### `replaceAllHeaders` {#member-replaceAllHeaders-35}

`public Builder replaceAllHeaders(Headers headers);`

用给定集合中的值替换同名的 HTTP 请求标头。

##### `replaceAllHeaders` {#member-replaceAllHeaders-36}

`public Builder replaceAllHeaders(Map<String, Iterable<String>> headers);`

用给定集合中的值替换同名的 HTTP 请求标头。

##### `removeHeaders` {#member-removeHeaders-37}

`public Builder removeHeaders(String name);`

移除指定名称的 HTTP 请求标头。

##### `removeAllHeaders` {#member-removeAllHeaders-38}

`public Builder removeAllHeaders(Set<String> names);`

移除名称位于给定集合中的 HTTP 请求标头。

##### [`queryParams`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/queryParams) {#member-queryParams-39}

`public Builder queryParams(QueryParams queryParams);`

替换构建器中的 URL 查询参数配置。

##### [`queryParams`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/queryParams) {#member-queryParams-40}

`public Builder queryParams(Map<String, Iterable<String>> queryParams);`

替换构建器中的 URL 查询参数配置。

##### `putQueryParam` {#member-putQueryParam-41}

`public Builder putQueryParam(String key, String value);`

向指定 URL 查询参数追加一个值。

##### `putQueryParams` {#member-putQueryParams-42}

`public Builder putQueryParams(String key, Iterable<String> values);`

向指定 URL 查询参数追加多个值。

##### `putAllQueryParams` {#member-putAllQueryParams-43}

`public Builder putAllQueryParams(QueryParams queryParams);`

追加给定集合中的所有 URL 查询参数。

##### `putAllQueryParams` {#member-putAllQueryParams-44}

`public Builder putAllQueryParams(Map<String, Iterable<String>> queryParams);`

追加给定集合中的所有 URL 查询参数。

##### `replaceQueryParams` {#member-replaceQueryParams-45}

`public Builder replaceQueryParams(String key, String value);`

替换指定 URL 查询参数的现有值。

##### `replaceQueryParams` {#member-replaceQueryParams-46}

`public Builder replaceQueryParams(String key, Iterable<String> values);`

替换指定 URL 查询参数的现有值。

##### `replaceAllQueryParams` {#member-replaceAllQueryParams-47}

`public Builder replaceAllQueryParams(QueryParams queryParams);`

用给定集合中的值替换同名的 URL 查询参数。

##### `replaceAllQueryParams` {#member-replaceAllQueryParams-48}

`public Builder replaceAllQueryParams(Map<String, Iterable<String>> queryParams);`

用给定集合中的值替换同名的 URL 查询参数。

##### `removeQueryParams` {#member-removeQueryParams-49}

`public Builder removeQueryParams(String key);`

移除指定名称的 URL 查询参数。

##### `removeAllQueryParams` {#member-removeAllQueryParams-50}

`public Builder removeAllQueryParams(Set<String> keys);`

移除名称位于给定集合中的 URL 查询参数。

##### [`timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/timeout) {#member-timeout-51}

`public Timeout timeout();`

读取构建器当前使用的超时配置。

##### `fromEnv` {#member-fromEnv-52}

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


##### `build` {#member-build-53}

`public ClientOptions build();`

构建不可变的客户端选项。未设置 `httpClient` 时会抛出 `IllegalStateException`。 原文列出的必填字段：

```java
.httpClient()
```

### 公开方法

##### [`close`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/close) {#member-close-54}

`public void close();`

关闭此配置关联的 HTTP 客户端和等待机制，释放其底层资源。该类型不实现 `AutoCloseable`。客户端选项通常会长期使用，不应在短作用域结束时急于关闭。
