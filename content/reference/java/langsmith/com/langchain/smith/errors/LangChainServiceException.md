---
title: LangChainServiceException
kind: exception
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainServiceException
status: translated
qualifiedName: com.langchain.smith.errors.LangChainServiceException
descriptionZh: 封装服务的 HTTP 错误响应：状态码、响应头和响应正文。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/errors/LangChainServiceException.kt#L6
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

表示 LangSmith Java SDK 中服务返回的 HTTP 错误，是 [`LangChainException`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainException) 的抽象子类。

## 签名

```java
abstract public class LangChainServiceException extends LangChainException
```

## 方法

### [`statusCode`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainServiceException/statusCode) {#member-statusCode-0}

```java
public abstract int statusCode()
```

返回响应的 HTTP 状态码。

### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainServiceException/headers) {#member-headers-1}

```java
public abstract Headers headers()
```

返回响应头。

### [`body`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainServiceException/body) {#member-body-2}

```java
public abstract JsonValue body()
```

以 `JsonValue` 返回响应正文。
