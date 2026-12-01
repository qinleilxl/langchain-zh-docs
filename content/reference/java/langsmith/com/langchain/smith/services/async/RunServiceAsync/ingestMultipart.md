---
title: ingestMultipart
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/ingestMultipart
status: translated
qualifiedName: com.langchain.smith.services.async.RunServiceAsync.ingestMultipart
descriptionZh: 在一个 multipart/form-data 请求中写入多条运行记录、反馈对象和二进制附件。批量写入量较大时，这种方式的性能最佳。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/async/RunServiceAsync.kt#L226
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

在一个 `multipart/form-data` 请求中写入多条运行记录、反馈对象和二进制附件。批量写入量较大时，这种方式的性能最佳。

所属接口：[`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)。

## 签名

```java
public CompletableFuture<RunIngestMultipartResponse> ingestMultipart();
public CompletableFuture<RunIngestMultipartResponse> ingestMultipart(RunIngestMultipartParams params, RequestOptions requestOptions);
public CompletableFuture<RunIngestMultipartResponse> ingestMultipart(RunIngestMultipartParams params);
public CompletableFuture<RunIngestMultipartResponse> ingestMultipart(RequestOptions requestOptions);
```

## 参数

- `params`（`RunIngestMultipartParams`）：封装多部分写入请求的参数。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`POST /runs/multipart`。

每个部分的名称采用 `<event>.<run_id>[.<field>]` 格式。`event` 可以是 `post`、`patch`、`feedback` 或 `attachment`。

- `post|patch.<run_id>`：JSON 格式的运行记录数据。
- `post|patch.<run_id>.<field>`：单独传输的运行记录字段，可以是 `inputs`、`outputs`、`events`、`error`、`extra` 或 `serialized`。
- `feedback.<run_id>`：JSON 格式的反馈数据，必须包含 `trace_id`。
- `attachment.<run_id>.<filename>`：存入 S3 的任意二进制附件。

每个部分都要设置 `Content-Type`，并提供 `Content-Length` 标头或 `length` 参数。单个部分不能设置 `Content-Encoding`；整个请求可设置 `Content-Encoding: gzip` 或 `Content-Encoding: zstd`。

## 返回值

返回 `CompletableFuture<RunIngestMultipartResponse>`。异步完成后可取得多部分写入的响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public CompletableFuture<HttpResponseFor<RunIngestMultipartResponse>> ingestMultipart();
public CompletableFuture<HttpResponseFor<RunIngestMultipartResponse>> ingestMultipart(RunIngestMultipartParams params, RequestOptions requestOptions);
public CompletableFuture<HttpResponseFor<RunIngestMultipartResponse>> ingestMultipart(RunIngestMultipartParams params);
public CompletableFuture<HttpResponseFor<RunIngestMultipartResponse>> ingestMultipart(RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
