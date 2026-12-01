---
title: group
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/group
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService.group
descriptionZh: 取得运行分组服务，用于按条件对运行记录分组和统计。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L58
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

取得运行分组服务，用于按条件对运行记录分组和统计。

所属接口：[`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)。

## 签名

```java
public GroupService group();
```

## 返回值

返回 `GroupService`。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public GroupService.WithRawResponse group();
```
