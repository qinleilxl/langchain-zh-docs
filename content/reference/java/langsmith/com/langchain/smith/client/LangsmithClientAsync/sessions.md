---
title: sessions
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sessions
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.sessions
descriptionZh: 获取用于访问追踪项目（会话）的异步服务。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L87
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 获取访问追踪项目（会话）的异步服务。服务提供 `create()`、`retrieve()`、`list()` 等方法，用于创建和查询项目。

## 签名

```java
public SessionServiceAsync sessions();
```

## 返回值

返回 `SessionServiceAsync`。该服务使用客户端的配置。
