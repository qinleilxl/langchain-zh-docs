---
title: timeout
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions/timeout
status: translated
qualifiedName: com.langchain.smith.core.RequestOptions.Builder.timeout
descriptionZh: 覆盖本次请求的超时设置。传入 Timeout 可以指定各阶段的时限；传入 Duration 仅设置整个调用的时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/RequestOptions.kt#L39
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

覆盖本次请求的超时设置。传入 `Timeout` 可以指定各阶段的时限；传入 `Duration` 仅设置整个调用的时限。

所属：[`RequestOptions.Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/RequestOptions)。

## 签名

```java
public Builder timeout(Timeout timeout);
public Builder timeout(Duration timeout);
```

## 参数

- `timeout`（`Timeout` 或 `Duration`）：超时配置或单次调用的整体时限。

## 返回值

返回 `Builder`。
