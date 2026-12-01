---
title: sync
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/sync
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.sync
descriptionZh: 返回采用同步执行方式的客户端。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L73
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从异步的 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 切换到同步执行方式。返回的客户端与当前客户端共享底层资源，例如连接池和线程池。

## 签名

```java
public LangsmithClient sync();
```

## 返回值

返回 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient)。其 [`async()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/async) 方法可切回异步执行。
