---
title: retrieve
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/retrieve
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.retrieve
descriptionZh: 按 ID 获取指定运行记录。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L84
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

按 ID 获取指定运行记录。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunSchema> retrieve(String runId);
public CompletableFuture<RunSchema> retrieve(String runId, RunRetrieveParams params, RequestOptions requestOptions);
public CompletableFuture<RunSchema> retrieve(String runId, RunRetrieveParams params);
public CompletableFuture<RunSchema> retrieve(RunRetrieveParams params, RequestOptions requestOptions);
public CompletableFuture<RunSchema> retrieve(RunRetrieveParams params);
public CompletableFuture<RunSchema> retrieve(String runId, RequestOptions requestOptions);
```

## 参数

- `runId`（`String`）：运行记录的 ID。
- `params`（`RunRetrieveParams`）：指定运行记录 ID，可附带查询选项。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`GET /api/v1/runs/{run_id}`。

## 返回值

返回 `CompletableFuture<RunSchema>`。异步完成后可取得该运行记录的详细数据。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunSchema>> retrieve(String runId);
public CompletableFuture<HttpResponseFor<RunSchema>> retrieve(String runId, RunRetrieveParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunSchema>> retrieve(String runId, RunRetrieveParams params);
public CompletableFuture<HttpResponseFor<RunSchema>> retrieve(RunRetrieveParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunSchema>> retrieve(RunRetrieveParams params);
public CompletableFuture<HttpResponseFor<RunSchema>> retrieve(String runId, RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
