---
title: update
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/update
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService.update
descriptionZh: 按 ID 更新运行记录。请求正文只应包含要修改的字段，服务会忽略未知字段。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L112
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

按 ID 更新运行记录。请求正文只应包含要修改的字段，服务会忽略未知字段。

所属接口：[`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)。

## 签名

```java
public RunUpdateResponse update(JsonValue runId, RunUpdateParams params);
public RunUpdateResponse update(JsonValue runId, RunUpdateParams params, RequestOptions requestOptions);
public RunUpdateResponse update(RunUpdateParams params);
public RunUpdateResponse update(RunUpdateParams params, RequestOptions requestOptions);
```

## 参数

- `runId`（`JsonValue`）：运行记录的 ID。
- `params`（`RunUpdateParams`）：封装要修改的字段；不单独传 ID 时，需在这里提供 ID。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。

## 请求

对应的 HTTP 端点：`PATCH /runs/{run_id}`。

## 返回值

返回 `RunUpdateResponse`。本次更新的响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public HttpResponseFor<RunUpdateResponse> update(JsonValue runId, RunUpdateParams params);
public HttpResponseFor<RunUpdateResponse> update(JsonValue runId, RunUpdateParams params, RequestOptions requestOptions);
public HttpResponseFor<RunUpdateResponse> update(RunUpdateParams params);
public HttpResponseFor<RunUpdateResponse> update(RunUpdateParams params, RequestOptions requestOptions);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
