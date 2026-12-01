---
title: delete
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/delete
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.delete
descriptionZh: 按追踪 ID 或元数据键值对删除指定的运行记录。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L141
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

按追踪 ID 或元数据键值对删除指定的运行记录。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunDeleteResponse> delete();
public CompletableFuture<RunDeleteResponse> delete(RunDeleteParams params, RequestOptions requestOptions);
public CompletableFuture<RunDeleteResponse> delete(RunDeleteParams params);
public CompletableFuture<RunDeleteResponse> delete(RequestOptions requestOptions);
```

## 参数

- `params`（`RunDeleteParams`）：指定要删除的运行记录范围。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`POST /api/v1/runs/delete`。

## 返回值

返回 `CompletableFuture<RunDeleteResponse>`。异步完成后可取得本次删除的响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunDeleteResponse>> delete();
public CompletableFuture<HttpResponseFor<RunDeleteResponse>> delete(RunDeleteParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunDeleteResponse>> delete(RunDeleteParams params);
public CompletableFuture<HttpResponseFor<RunDeleteResponse>> delete(RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
