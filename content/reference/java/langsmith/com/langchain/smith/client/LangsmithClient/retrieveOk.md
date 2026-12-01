---
title: retrieveOk
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/retrieveOk
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClient.retrieveOk
descriptionZh: 通过同步客户端调用 Ok 接口。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClient.kt#L200
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

通过 [`LangsmithClient`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient) 调用 Ok 接口（`GET /api/v1/ok`）。

## 签名

```java
public ClientRetrieveOkResponse retrieveOk();
public ClientRetrieveOkResponse retrieveOk(ClientRetrieveOkParams params, RequestOptions requestOptions);
public ClientRetrieveOkResponse retrieveOk(ClientRetrieveOkParams params);
public ClientRetrieveOkResponse retrieveOk(RequestOptions requestOptions);
```

## 参数

- `params`（`ClientRetrieveOkParams`）：[`ClientRetrieveOkParams`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/ClientRetrieveOkParams)。可携带额外标头和查询参数；省略时使用 `ClientRetrieveOkParams.none()`。
- `requestOptions`（`RequestOptions`）：用于本次调用的请求选项。未提供时使用 `RequestOptions.none()`。

## 返回值

返回解析后的 [`ClientRetrieveOkResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/ClientRetrieveOkResponse)。

## 读取原始响应

要读取原始 HTTP 响应，可通过 [`withRawResponse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClient/withRawResponse) 获取相应视图，再调用其 `retrieveOk()` 方法。
