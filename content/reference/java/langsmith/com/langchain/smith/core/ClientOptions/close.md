---
title: close
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/close
status: translated
qualifiedName: com.langchain.smith.core.ClientOptions.close
descriptionZh: 关闭此配置关联的 HTTP 客户端和等待机制，释放其底层资源。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/ClientOptions.kt#L516
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

关闭此配置关联的 HTTP 客户端和等待机制，释放其底层资源。

所属：[`ClientOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions)。

## 签名

```java
public void close();
```

客户端选项通常会长期使用。本类没有实现 `AutoCloseable`，不适合把它放在短作用域的 `try-with-resources` 中。
