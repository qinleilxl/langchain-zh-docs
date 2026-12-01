---
title: parse
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse
status: translated
qualifiedName: com.langchain.smith.core.http.HttpResponseFor.parse
descriptionZh: 解析并返回类型为 T 的响应正文。SDK 内部包装器会在首次调用时解析，然后复用同一个结果。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/http/HttpResponseFor.kt#L6
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

解析并返回类型为 `T` 的响应正文。SDK 内部包装器会在首次调用时解析，然后复用同一个结果。

所属：[`HttpResponseFor`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor)。

## 签名

```java
public T parse();
```

## 返回值

返回 `T`。
