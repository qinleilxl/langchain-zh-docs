---
title: runs
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/runs
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.runs
descriptionZh: 获取用于访问运行记录的异步服务。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L101
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 获取访问运行记录的异步服务。服务提供 `create()`、`retrieve()`、`query()` 等方法，用于创建和查询运行。

## 签名

```java
public RunServiceAsync runs();
```

## 返回值

返回 `RunServiceAsync`。该服务使用客户端的配置。
