---
title: withOptions
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/withOptions
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.withOptions
descriptionZh: 应用选项修改并返回新的异步客户端视图。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L85
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

根据当前 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 的配置建立一个应用了指定修改的异步客户端视图。原客户端不变。

## 签名

```java
public LangsmithClientAsync withOptions(Consumer<ClientOptions.Builder> modifier);
```

## 参数

- `modifier`（`Consumer<ClientOptions.Builder>`）：接收从现有选项创建的构建器，并对其进行修改。

## 返回值

返回 `LangsmithClientAsync`。
