---
title: NotFoundException
kind: exception
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException
status: translated
qualifiedName: com.langchain.smith.errors.NotFoundException
descriptionZh: 表示服务返回 HTTP 404（未找到资源）。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/errors/NotFoundException.kt#L9
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

表示服务返回 HTTP 404（未找到资源）。它继承 [`LangChainServiceException`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/LangChainServiceException)，并提供对响应头和正文的访问。

## 签名

```java
public class NotFoundException extends LangChainServiceException
```

## 异常方法

### [`statusCode`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/statusCode) {#member-statusCode-0}

```java
public int statusCode()
```

返回固定的 HTTP 状态码 `404`。

### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/headers) {#member-headers-1}

```java
public Headers headers()
```

返回响应头。

### [`body`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/body) {#member-body-2}

```java
public JsonValue body()
```

以 `JsonValue` 返回响应正文。

### [`toBuilder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/toBuilder) {#member-toBuilder-3}

```java
public NotFoundException.Builder toBuilder()
```

返回一个以当前异常内容初始化的构建器。

### [`builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/builder) {#member-builder-4}

```java
public static NotFoundException.Builder builder()
```

返回一个可变的构建器，用于创建 `NotFoundException`。以下片段列出需设置的字段：

```java
.headers()
.body()
```

## 构建器方法

### [`headers`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/headers) {#member-headers-5}

```java
public NotFoundException.Builder headers(Headers headers)
```

设置响应头，并返回此构建器。

### [`body`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/body) {#member-body-6}

```java
public NotFoundException.Builder body(JsonValue body)
```

设置响应正文，并返回此构建器。

### [`cause`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/cause) {#member-cause-7}

```java
public NotFoundException.Builder cause(Throwable cause)
```

设置底层原因（可为 `null`），并返回此构建器。

### [`cause`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/cause) {#member-cause-8}

```java
public NotFoundException.Builder cause(Optional<Throwable> cause)
```

等效于把 `cause.orElse(null)` 传给 `cause(Throwable cause)`。

### [`build`](https://reference.langchain.com/java/langsmith/com/langchain/smith/errors/NotFoundException/build) {#member-build-9}

```java
public NotFoundException build()
```

返回一个不可变的 `NotFoundException` 实例。之后修改构建器不会影响已返回的实例；缺少任何必填字段时抛出 `IllegalStateException`。
