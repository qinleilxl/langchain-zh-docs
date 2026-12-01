---
title: InternalServerException
kind: exception
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException
status: translated
qualifiedName: com.langchain.smith.errors.InternalServerException
descriptionZh: 表示服务返回 5xx 错误。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/errors/InternalServerException.kt#L9
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

表示服务返回 5xx 错误。异常保留实际的 HTTP 状态码。它继承 [`LangChainServiceException`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainServiceException)，并提供对响应头和正文的访问。

## 签名

```java
public class InternalServerException extends LangChainServiceException
```

## 异常方法

### [`statusCode`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/statusCode) {#member-statusCode-0}

```java
public int statusCode()
```

返回响应的 HTTP 状态码。

### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/headers) {#member-headers-1}

```java
public Headers headers()
```

返回响应头。

### [`body`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/body) {#member-body-2}

```java
public JsonValue body()
```

以 `JsonValue` 返回响应正文。

### [`toBuilder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/toBuilder) {#member-toBuilder-3}

```java
public InternalServerException.Builder toBuilder()
```

返回一个以当前异常内容初始化的构建器。

### [`builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/builder) {#member-builder-4}

```java
public static InternalServerException.Builder builder()
```

返回一个可变的构建器，用于创建 `InternalServerException`。以下片段列出需设置的字段：

```java
.statusCode()
.headers()
.body()
```

## 构建器方法

### [`statusCode`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/statusCode) {#member-statusCode-5}

```java
public InternalServerException.Builder statusCode(int statusCode)
```

设置响应的 HTTP 状态码，并返回此构建器。

### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/headers) {#member-headers-6}

```java
public InternalServerException.Builder headers(Headers headers)
```

设置响应头，并返回此构建器。

### [`body`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/body) {#member-body-7}

```java
public InternalServerException.Builder body(JsonValue body)
```

设置响应正文，并返回此构建器。

### [`cause`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/cause) {#member-cause-8}

```java
public InternalServerException.Builder cause(Throwable cause)
```

设置底层原因（可为 `null`），并返回此构建器。

### [`cause`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/cause) {#member-cause-9}

```java
public InternalServerException.Builder cause(Optional<Throwable> cause)
```

等效于把 `cause.orElse(null)` 传给 `cause(Throwable cause)`。

### [`build`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/InternalServerException/build) {#member-build-10}

```java
public InternalServerException build()
```

返回一个不可变的 `InternalServerException` 实例。之后修改构建器不会影响已返回的实例；缺少任何必填字段时抛出 `IllegalStateException`。
