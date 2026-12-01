---
title: HttpResponseFor
kind: interface
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor
status: translated
qualifiedName: com.langchain.smith.core.http.HttpResponseFor
descriptionZh: 原始 HTTP 响应接口，在 HttpResponse 的状态码、标头和正文之外提供类型化的解析结果。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/http/HttpResponseFor.kt#L3
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

原始 HTTP 响应接口，在 `HttpResponse` 的状态码、标头和正文之外提供类型化的解析结果。

请关闭使用完毕的响应。调用 `parse()` 不等于关闭响应。

## 签名

```java
public interface HttpResponseFor<T> extends HttpResponse
```

## 方法

### 公开方法

##### [`parse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse) {#member-parse-0}

`public T parse();`

解析并返回类型为 `T` 的响应正文。SDK 内部包装器会在首次调用时解析，然后复用同一个结果。
