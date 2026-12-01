---
title: responseValidation
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/responseValidation
status: translated
qualifiedName: com.langchain.smith.core.RequestOptions.Builder.responseValidation
descriptionZh: 覆盖本次请求的响应结构校验设置。不指定时，沿用客户端配置。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/RequestOptions.kt#L35
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

覆盖本次请求的响应结构校验设置。不指定时，沿用客户端配置。

所属：[`RequestOptions.Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions)。

## 签名

```java
public Builder responseValidation(boolean responseValidation);
```

## 参数

- `responseValidation`（`boolean`）：是否在返回响应前验证其结构。

## 返回值

返回 `Builder`。
