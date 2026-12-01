---
title: withOptions
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withOptions
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService.withOptions
descriptionZh: 应用指定的客户端选项，返回新的服务视图。原服务保持不变。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L52
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

应用指定的客户端选项，返回新的服务视图。原服务保持不变。

所属接口：[`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)。

## 签名

```java
public RunService withOptions(Consumer<ClientOptions.Builder> modifier);
```

## 参数

- `modifier`（`Consumer<ClientOptions.Builder>`）：用于修改 `ClientOptions.Builder` 的回调。

## 返回值

返回 `RunService`。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public RunService.WithRawResponse withOptions(Consumer<ClientOptions.Builder> modifier);
```
