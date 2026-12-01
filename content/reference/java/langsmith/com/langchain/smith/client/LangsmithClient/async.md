---
title: async
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/async
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient.async
descriptionZh: 返回采用异步执行方式的客户端。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L73
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从同步的 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient) 切换到异步执行方式。返回的客户端与当前客户端共享底层资源，例如连接池和线程池。

## 签名

```java
public LangsmithClientAsync async();
```

## 返回值

返回 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync)。其 [`sync()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sync) 方法可切回同步执行。
