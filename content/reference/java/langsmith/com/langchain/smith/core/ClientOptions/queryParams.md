---
title: queryParams
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions/queryParams
status: translated
qualifiedName: com.langchain.smith.core.ClientOptions.Builder.queryParams
descriptionZh: 替换构建器中的 URL 查询参数配置。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/ClientOptions.kt#L354
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

替换构建器中的 URL 查询参数配置。

所属：[`ClientOptions.Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/ClientOptions)。

## 签名

```java
public Builder queryParams(QueryParams queryParams);
public Builder queryParams(Map<String, Iterable<String>> queryParams);
```

## 参数

- `queryParams`（`QueryParams` 或 `Map<String, Iterable<String>>`）：要应用的 URL 查询参数。

## 返回值

返回 `Builder`。
