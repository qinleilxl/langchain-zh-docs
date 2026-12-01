---
title: applyDefaults
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/applyDefaults
status: translated
qualifiedName: com.langchain.smith.core.RequestOptions.applyDefaults
descriptionZh: 使用传入选项补齐当前没有设置的字段。两边都设置了超时时，逐项保留当前显式设置的时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/RequestOptions.kt#L22
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

使用传入选项补齐当前没有设置的字段。两边都设置了超时时，逐项保留当前显式设置的时限。

所属：[`RequestOptions`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions)。

## 签名

```java
public RequestOptions applyDefaults(RequestOptions options);
```

## 参数

- `options`（`RequestOptions`）：用于补齐尚未设置字段的默认选项。

## 返回值

返回 `RequestOptions`。
