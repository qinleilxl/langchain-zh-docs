---
title: feedback
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/feedback
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.feedback
descriptionZh: 获取用于访问反馈的异步服务。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L103
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 获取访问反馈的异步服务。服务提供 `create()`、`retrieve()`、`list()` 等方法，用于提交或查询反馈。

## 签名

```java
public FeedbackServiceAsync feedback();
```

## 返回值

返回 `FeedbackServiceAsync`。该服务使用客户端的配置。
