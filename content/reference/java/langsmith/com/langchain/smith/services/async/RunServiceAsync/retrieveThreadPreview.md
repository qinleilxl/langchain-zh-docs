---
title: retrieveThreadPreview
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/retrieveThreadPreview
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.retrieveThreadPreview
descriptionZh: 按线程 ID 获取预览。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L272
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

按线程 ID 获取预览。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params);
public CompletableFuture<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);
public CompletableFuture<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(RunRetrieveThreadPreviewParams params);
public CompletableFuture<RunRetrieveThreadPreviewResponse> retrieveThreadPreview(RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);
```

## 参数

- `threadId`（`String`）：线程的 ID。
- `params`（`RunRetrieveThreadPreviewParams`）：传入线程 ID 和适用的查询选项。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`GET /api/v1/runs/threads/{thread_id}`。

## 返回值

返回 `CompletableFuture<RunRetrieveThreadPreviewResponse>`。异步完成后可取得指定线程的预览数据。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunRetrieveThreadPreviewResponse>> retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params);
public CompletableFuture<HttpResponseFor<RunRetrieveThreadPreviewResponse>> retrieveThreadPreview(String threadId, RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunRetrieveThreadPreviewResponse>> retrieveThreadPreview(RunRetrieveThreadPreviewParams params);
public CompletableFuture<HttpResponseFor<RunRetrieveThreadPreviewResponse>> retrieveThreadPreview(RunRetrieveThreadPreviewParams params, RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
