---
title: close
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/close
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.close
descriptionZh: 关闭异步客户端并释放底层资源。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L231
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

关闭 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 并释放其底层资源。

该客户端适合长期使用，通常不应在 `try-with-resources` 中随单次调用关闭。因此，`close()` 并非从 `AutoCloseable` 继承而来。

通常无需调用该方法。默认 HTTP 客户端会自动释放持续空闲的线程和连接。应用若需主动释放不用的资源，可显式调用 `close()`。

## 签名

```java
public void close();
```

## 返回值

无返回值。
