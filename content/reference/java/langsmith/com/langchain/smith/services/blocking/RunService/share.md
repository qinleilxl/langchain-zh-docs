---
title: share
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/share
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService.share
descriptionZh: 取得运行共享服务，用于创建、查看或撤销运行记录的共享链接。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L56
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

取得运行共享服务，用于创建、查看或撤销运行记录的共享链接。

所属接口：[`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)。

## 签名

```java
public ShareService share();
```

## 返回值

返回 `ShareService`。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public ShareService.WithRawResponse share();
```
