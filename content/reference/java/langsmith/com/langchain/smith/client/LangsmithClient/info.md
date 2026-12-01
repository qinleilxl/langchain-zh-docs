---
title: info
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/info
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient.info
descriptionZh: 获取用于访问LangSmith 服务信息的同步服务。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L115
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient) 获取访问LangSmith 服务信息的同步服务。服务提供 `list()` 和 `retrieveHealth()`，可读取服务器信息和健康状态。

## 签名

```java
public InfoService info();
```

## 返回值

返回 `InfoService`。该服务使用客户端的配置。
