---
title: create
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/create
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.create
descriptionZh: 将单条运行记录加入写入队列。请求正文是 JSON 编码的运行记录对象，必须符合 Run 架构。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L64
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

将单条运行记录加入写入队列。请求正文是 JSON 编码的运行记录对象，必须符合 `Run` 架构。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunCreateResponse> create(RunCreateParams params);
public CompletableFuture<RunCreateResponse> create(RunCreateParams params, RequestOptions requestOptions);
public CompletableFuture<RunCreateResponse> create(Run run, RequestOptions requestOptions);
public CompletableFuture<RunCreateResponse> create(Run run);
```

## 参数

- `params`（`RunCreateParams`）：封装待写入的运行记录。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。
- `run`（`Run`）：要提交的运行记录对象。

## 请求

对应的 HTTP 端点：`POST /runs`。

## 返回值

返回 `CompletableFuture<RunCreateResponse>`。异步完成后可取得单条运行记录的写入响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunCreateResponse>> create(RunCreateParams params);
public CompletableFuture<HttpResponseFor<RunCreateResponse>> create(RunCreateParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunCreateResponse>> create(Run run, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunCreateResponse>> create(Run run);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
