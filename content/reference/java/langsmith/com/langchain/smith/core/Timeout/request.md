---
title: request
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/request
status: translated
qualifiedName: com.langchain.smith.core.Timeout.request
descriptionZh: 单次 HTTP 调用的总时限，包括 DNS 解析、连接、写入请求正文、服务器处理和读取响应正文，不含重试。默认为 Duration.ofMinutes(1)；Duration.ZERO 表示不设时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/Timeout.kt#L50
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

单次 HTTP 调用的总时限，包括 DNS 解析、连接、写入请求正文、服务器处理和读取响应正文，不含重试。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。

所属：[`Timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout)。

## 签名

```java
public Duration request();
```

## 返回值

返回 `Duration`。
