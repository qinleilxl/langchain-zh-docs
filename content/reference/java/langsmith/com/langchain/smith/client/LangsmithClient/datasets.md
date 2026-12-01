---
title: datasets
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/datasets
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient.datasets
descriptionZh: 获取用于访问数据集的同步服务。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L99
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

从 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient) 获取访问数据集的同步服务。服务提供 `create()`、`retrieve()`、`search()` 等方法，用于创建、读取和搜索数据集。

## 签名

```java
public DatasetService datasets();
```

## 返回值

返回 `DatasetService`。该服务使用客户端的配置。
