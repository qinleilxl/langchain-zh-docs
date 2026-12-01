---
title: query
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/query
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.query
descriptionZh: 根据请求正文中的查询条件查找运行记录。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L248
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

根据请求正文中的查询条件查找运行记录。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunQueryResponse> query(RunQueryParams params);
public CompletableFuture<RunQueryResponse> query(RunQueryParams params, RequestOptions requestOptions);
public CompletableFuture<RunQueryResponse> query(BodyParamsForRunSchema bodyParamsForRunSchema, RequestOptions requestOptions);
public CompletableFuture<RunQueryResponse> query(BodyParamsForRunSchema bodyParamsForRunSchema);
```

## 参数

- `params`（`RunQueryParams`）：封装查询条件和选项。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。
- `bodyParamsForRunSchema`（`BodyParamsForRunSchema`）：运行记录查询的请求正文。

## 请求

对应的 HTTP 端点：`POST /api/v1/runs/query`。

## 返回值

返回 `CompletableFuture<RunQueryResponse>`。异步完成后可取得匹配的运行记录及分页游标。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunQueryResponse>> query(RunQueryParams params);
public CompletableFuture<HttpResponseFor<RunQueryResponse>> query(RunQueryParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunQueryResponse>> query(BodyParamsForRunSchema bodyParamsForRunSchema, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunQueryResponse>> query(BodyParamsForRunSchema bodyParamsForRunSchema);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
