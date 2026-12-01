---
title: headers
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/headers
status: translated
qualifiedName: com.langchain.smith.core.ClientOptions.Builder.headers
descriptionZh: 替换构建器中的 HTTP 请求标头配置。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/ClientOptions.kt#L318
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

替换构建器中的 HTTP 请求标头配置。

所属：[`ClientOptions.Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions)。

## 签名

```java
public Builder headers(Headers headers);
public Builder headers(Map<String, Iterable<String>> headers);
```

## 参数

- `headers`（`Headers` 或 `Map<String, Iterable<String>>`）：要应用的 HTTP 请求标头。

## 返回值

返回 `Builder`。
