---
title: ingestBatch
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/ingestBatch
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.ingestBatch
descriptionZh: 在一个 JSON 请求中批量写入运行记录。请求正文必须包含 post、patch 数组或两者；数组元素是运行记录对象。提交数百条记录时，优先使用这个端点，而不是逐条写入。字段特别大或带有附件时，请使用 /runs/multipart。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L194
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

在一个 JSON 请求中批量写入运行记录。请求正文必须包含 `post`、`patch` 数组或两者；数组元素是运行记录对象。提交数百条记录时，优先使用这个端点，而不是逐条写入。字段特别大或带有附件时，请使用 `/runs/multipart`。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunIngestBatchResponse> ingestBatch();
public CompletableFuture<RunIngestBatchResponse> ingestBatch(RunIngestBatchParams params, RequestOptions requestOptions);
public CompletableFuture<RunIngestBatchResponse> ingestBatch(RunIngestBatchParams params);
public CompletableFuture<RunIngestBatchResponse> ingestBatch(RequestOptions requestOptions);
```

## 参数

- `params`（`RunIngestBatchParams`）：封装需要写入的 `post`、`patch` 数组。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`POST /runs/batch`。

## 返回值

返回 `CompletableFuture<RunIngestBatchResponse>`。异步完成后可取得批量写入的响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunIngestBatchResponse>> ingestBatch();
public CompletableFuture<HttpResponseFor<RunIngestBatchResponse>> ingestBatch(RunIngestBatchParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunIngestBatchResponse>> ingestBatch(RunIngestBatchParams params);
public CompletableFuture<HttpResponseFor<RunIngestBatchResponse>> ingestBatch(RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
