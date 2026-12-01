---
title: connect
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout/connect
status: translated
qualifiedName: com.langchain.smith.core.Timeout.connect
descriptionZh: 建立主机连接所允许的最长时间。默认为 Duration.ofMinutes(1)；Duration.ZERO 表示不设时限。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/core/Timeout.kt#L20
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

建立主机连接所允许的最长时间。默认为 `Duration.ofMinutes(1)`；`Duration.ZERO` 表示不设时限。

所属：[`Timeout`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/Timeout)。

## 签名

```java
public Duration connect();
```

## 返回值

返回 `Duration`。
