---
title: sessions
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/sessions
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient.sessions
descriptionZh: 获取用于访问追踪项目（会话）的同步服务。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L87
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient) 获取访问追踪项目（会话）的同步服务。服务提供 `create()`、`retrieve()`、`list()` 等方法，用于创建和查询项目。

## 签名

```java
public SessionService sessions();
```

## 返回值

返回 `SessionService`。该服务使用客户端的配置。
