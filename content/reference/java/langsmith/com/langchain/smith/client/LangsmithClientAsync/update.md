---
title: update
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/update
status: translated
qualifiedName: com.langchain.smith.client.LangsmithClientAsync.update
descriptionZh: 通过异步客户端设置仓库的点赞状态。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/client/LangsmithClientAsync.kt#L152
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

通过 [`LangsmithClientAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync) 为仓库设置点赞状态。此处的 `update` 调用 `POST /api/v1/likes/{owner}/{repo}`。

## 签名

```java
public CompletableFuture<ClientUpdateResponse> update(String repo, ClientUpdateParams params);
public CompletableFuture<ClientUpdateResponse> update(String repo, ClientUpdateParams params, RequestOptions requestOptions);
public CompletableFuture<ClientUpdateResponse> update(ClientUpdateParams params);
public CompletableFuture<ClientUpdateResponse> update(ClientUpdateParams params, RequestOptions requestOptions);
```

## 参数

- `repo`（`String`）：仓库名称。若直接传入，则覆盖 `params` 中的仓库名称；使用不接收 `repo` 的重载时，必须在 `params` 中提供该值。
- `params`（`ClientUpdateParams`）：[`ClientUpdateParams`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/ClientUpdateParams) 请求参数。构建时必填 `owner`（所有者）和 `like`（布尔值，表示是否点赞）。
- `requestOptions`（`RequestOptions`）：用于本次调用的请求选项。未提供时使用 `RequestOptions.none()`。

## 返回值

返回 `CompletableFuture<ClientUpdateResponse>`。其成功完成时提供解析后的 [`ClientUpdateResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/ClientUpdateResponse)，可通过 `likes()` 读取点赞数。

## 读取原始响应

要读取原始 HTTP 响应，可通过 [`withRawResponse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/client/LangsmithClientAsync/withRawResponse) 获取相应视图，再调用其 `update()` 方法。
