---
title: write
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/write
status: translated
qualifiedName: com.langchain.smith.core.Timeout.write
descriptionZh: 向服务端发送请求时，相邻两个数据包之间允许等待的最长时间。默认沿用 request()；Duration.ZERO 表示不设时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/Timeout.kt#L38
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

向服务端发送请求时，相邻两个数据包之间允许等待的最长时间。默认沿用 `request()`；`Duration.ZERO` 表示不设时限。

所属：[`Timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout)。

## 签名

```java
public Duration write();
```

## 返回值

返回 `Duration`。
