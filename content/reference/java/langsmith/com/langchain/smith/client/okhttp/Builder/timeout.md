---
title: timeout
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder/timeout
status: translated
qualifiedName: com.langchain.smith.client.okhttp.LangsmithOkHttpClient.Builder.timeout
descriptionZh: 设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 Timeout 可以分别配置各阶段；传入 Duration 则设置单次调用的整体时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-client-okhttp/src/main/kotlin/com/langchain/smith/client/okhttp/LangsmithOkHttpClient.kt#L170
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

设置 HTTP 调用各阶段的超时，不把重试计入同一次调用。传入 `Timeout` 可以分别配置各阶段；传入 `Duration` 则设置单次调用的整体时限。

所属：[`Builder`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/okhttp/Builder)。

## 签名

```java
public Builder timeout(Timeout timeout);
public Builder timeout(Duration timeout);
```

## 参数

- `timeout`（`Timeout` 或 `Duration`）：超时配置或单次调用的整体时限。

## 返回值

返回 `Builder`。
