---
title: baseUrl
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/baseUrl
status: translated
qualifiedName: com.langchain.smith.client.okhttp.LangsmithOkHttpClient.Builder.baseUrl
descriptionZh: 设置每次请求使用的基础 URL。固定源码中的默认值是占位地址 https://api.example.com。访问 LangSmith 的托管服务时，请显式配置部署地址。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-client-okhttp/src/main/kotlin/com/langchain/smith/client/okhttp/LangsmithOkHttpClient.kt#L149
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

设置每次请求使用的基础 URL。固定源码中的默认值是占位地址 `https://api.example.com`。访问 LangSmith 的托管服务时，请显式配置部署地址。

所属：[`Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder)。

## 签名

```java
public Builder baseUrl(String baseUrl);
public Builder baseUrl(Optional<String> baseUrl);
```

## 参数

- `baseUrl`（`String` 或 `Optional<String>`）：向该地址发起 API 请求。用 `null` 或空的 `Optional` 可清除覆盖值。

## 返回值

返回 `Builder`。
