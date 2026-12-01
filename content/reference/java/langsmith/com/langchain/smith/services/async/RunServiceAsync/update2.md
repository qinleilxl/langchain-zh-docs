---
title: update2
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/update2
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.update2
descriptionZh: 按运行记录 ID 更新一条记录，使用 /api/v1/runs/{run_id} 端点。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L323
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

按运行记录 ID 更新一条记录，使用 `/api/v1/runs/{run_id}` 端点。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunUpdate2Response> update2(String runId);
public CompletableFuture<RunUpdate2Response> update2(String runId, RunUpdate2Params params, RequestOptions requestOptions);
public CompletableFuture<RunUpdate2Response> update2(String runId, RunUpdate2Params params);
public CompletableFuture<RunUpdate2Response> update2(RunUpdate2Params params, RequestOptions requestOptions);
public CompletableFuture<RunUpdate2Response> update2(RunUpdate2Params params);
public CompletableFuture<RunUpdate2Response> update2(String runId, RequestOptions requestOptions);
```

## 参数

- `runId`（`String`）：运行记录的 ID。
- `params`（`RunUpdate2Params`）：封装要更新的字段；不单独传 ID 时，需在这里提供 ID。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`PATCH /api/v1/runs/{run_id}`。

## 返回值

返回 `CompletableFuture<RunUpdate2Response>`。异步完成后可取得本次更新的响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunUpdate2Response>> update2(String runId);
public CompletableFuture<HttpResponseFor<RunUpdate2Response>> update2(String runId, RunUpdate2Params params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunUpdate2Response>> update2(String runId, RunUpdate2Params params);
public CompletableFuture<HttpResponseFor<RunUpdate2Response>> update2(RunUpdate2Params params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunUpdate2Response>> update2(RunUpdate2Params params);
public CompletableFuture<HttpResponseFor<RunUpdate2Response>> update2(String runId, RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
