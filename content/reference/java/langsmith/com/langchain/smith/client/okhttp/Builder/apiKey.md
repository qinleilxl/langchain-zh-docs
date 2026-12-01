---
title: apiKey
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/apiKey
status: translated
qualifiedName: com.langchain.smith.client.okhttp.LangsmithOkHttpClient.Builder.apiKey
descriptionZh: 设置请求使用的 API 密钥。非空值作为 X-API-Key 请求标头发送。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-client-okhttp/src/main/kotlin/com/langchain/smith/client/okhttp/LangsmithOkHttpClient.kt#L198
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

设置请求使用的 API 密钥。非空值作为 `X-API-Key` 请求标头发送。

所属：[`Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder)。

## 签名

```java
public Builder apiKey(String apiKey);
public Builder apiKey(Optional<String> apiKey);
```

## 参数

- `apiKey`（`String` 或 `Optional<String>`）：API 密钥。

## 返回值

返回 `Builder`。
