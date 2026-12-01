---
title: LangChainRetryableException
kind: exception
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainRetryableException
status: translated
qualifiedName: com.langchain.smith.errors.LangChainRetryableException
descriptionZh: 表示可重试的暂时性错误。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/errors/LangChainRetryableException.kt#L11
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

这是 [`LangChainException`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainException) 的子类，表示可以重试的暂时性错误。在 HTTP 请求过程中抛出此异常时，SDK 会自动重试该请求，直到达到最大重试次数。

## 签名

```java
public class LangChainRetryableException
```

## 构造函数

```java
public LangChainRetryableException()
public LangChainRetryableException(String message)
public LangChainRetryableException(String message, Throwable cause)
```

- `message`：描述异常的消息，可以为 `null`。
- `cause`：引起该异常的底层原因（如果存在），可以为 `null`。
- 省略的参数默认为 `null`。
