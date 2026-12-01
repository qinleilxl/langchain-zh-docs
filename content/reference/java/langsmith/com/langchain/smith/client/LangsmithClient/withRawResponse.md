---
title: withRawResponse
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/withRawResponse
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient.withRawResponse
descriptionZh: 返回可读取原始 HTTP 响应的同步客户端视图。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L78
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

返回 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient) 的一个视图，通过它可以访问各方法返回的原始 HTTP 响应。

## 签名

```java
public WithRawResponse withRawResponse();
```

## 返回值

返回 `LangsmithClient.WithRawResponse`。

## 读取原始响应

对于返回 `HttpResponseFor<T>` 的调用，可查看状态码、标头和响应体，也可调用 `parse()` 得到解析后的结果。用完后关闭该响应。
