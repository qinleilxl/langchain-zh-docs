---
title: maxRetries
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/maxRetries
status: translated
qualifiedName: com.langchain.smith.core.ClientOptions.Builder.maxRetries
descriptionZh: 请求失败后按短暂的指数退避间隔重试。默认最多重试两次。可重试的错误包括网络连接错误，以及 HTTP 408（请求超时）、409（冲突）、429（请求过多）和 5xx（服务端错误）。API 也可以明确要求重试或不重试。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/ClientOptions.kt#L291
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

请求失败后按短暂的指数退避间隔重试。默认最多重试两次。可重试的错误包括网络连接错误，以及 HTTP 408（请求超时）、409（冲突）、429（请求过多）和 5xx（服务端错误）。API 也可以明确要求重试或不重试。

所属：[`ClientOptions.Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions)。

## 签名

```java
public Builder maxRetries(int maxRetries);
```

## 参数

- `maxRetries`（`int`）：请求失败后的最大重试次数。

## 返回值

返回 `Builder`。
