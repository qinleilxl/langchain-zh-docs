---
title: generateQuery
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/generateQuery
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService.generateQuery
descriptionZh: 将自然语言描述转换为可用于筛选运行记录的查询表达式。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L149
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

将自然语言描述转换为可用于筛选运行记录的查询表达式。

所属接口：[`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)。

## 签名

```java
public ResponseBodyForRunsGenerateQuery generateQuery(RunGenerateQueryParams params);
public ResponseBodyForRunsGenerateQuery generateQuery(RunGenerateQueryParams params, RequestOptions requestOptions);
public ResponseBodyForRunsGenerateQuery generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery, RequestOptions requestOptions);
public ResponseBodyForRunsGenerateQuery generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery);
```

## 参数

- `params`（`RunGenerateQueryParams`）：封装用于生成筛选表达式的请求正文。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。
- `requestBodyForRunsGenerateQuery`（`RequestBodyForRunsGenerateQuery`）：用于生成筛选表达式的请求正文。

## 请求

对应的 HTTP 端点：`POST /api/v1/runs/generate-query`。

## 返回值

返回 `ResponseBodyForRunsGenerateQuery`。生成的运行记录筛选表达式对应的响应。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RunGenerateQueryParams params);
public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RunGenerateQueryParams params, RequestOptions requestOptions);
public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery, RequestOptions requestOptions);
public HttpResponseFor<ResponseBodyForRunsGenerateQuery> generateQuery(RequestBodyForRunsGenerateQuery requestBodyForRunsGenerateQuery);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
