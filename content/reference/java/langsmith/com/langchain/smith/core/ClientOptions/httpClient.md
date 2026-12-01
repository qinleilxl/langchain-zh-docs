---
title: httpClient
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/httpClient
status: translated
qualifiedName: com.langchain.smith.core.ClientOptions.Builder.httpClient
descriptionZh: 设置 SDK 使用的 HTTP 客户端。可使用 langsmith-java-client-okhttp 提供的实现，也可以实现 SDK 自己的 HttpClient 接口。配置对象负责关闭传入的客户端。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/ClientOptions.kt#L196
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

设置 SDK 使用的 HTTP 客户端。可使用 `langsmith-java-client-okhttp` 提供的实现，也可以实现 SDK 自己的 `HttpClient` 接口。配置对象负责关闭传入的客户端。

所属：[`ClientOptions.Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions)。

## 签名

```java
public Builder httpClient(HttpClient httpClient);
```

## 参数

- `httpClient`（`HttpClient`）：SDK 使用的 HTTP 客户端。

## 返回值

返回 `Builder`。
