---
title: stats
kind: method
source: https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/stats
status: translated
qualifiedName: com.langchain.smith.services.blocking.RunService.stats
descriptionZh: 根据请求正文中的查询条件，获取匹配运行记录的统计数据。
version: 0.1.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/langsmith-java-core/src/main/kotlin/com/langchain/smith/services/blocking/RunService.kt#L281
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

根据请求正文中的查询条件，获取匹配运行记录的统计数据。

所属接口：[`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)。

## 签名

```java
public RunStatsResponse stats(RunStatsParams params);
public RunStatsResponse stats(RunStatsParams params, RequestOptions requestOptions);
public RunStatsResponse stats(RunStatsQueryParams runStatsQueryParams, RequestOptions requestOptions);
public RunStatsResponse stats(RunStatsQueryParams runStatsQueryParams);
```

## 参数

- `params`（`RunStatsParams`）：封装运行记录的统计查询。
- `requestOptions`（`RequestOptions`）：本次请求的响应校验与超时设置。省略时使用客户端配置。
- `runStatsQueryParams`（`RunStatsQueryParams`）：用于指定统计范围和条件的请求正文。

## 请求

对应的 HTTP 端点：`POST /api/v1/runs/stats`。

## 返回值

返回 `RunStatsResponse`。匹配运行记录的统计数据。

## 原始 HTTP 响应

从服务的 [`withRawResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService/withRawResponse) 取得原始响应视图后，可调用同名方法。

```java
public HttpResponseFor<RunStatsResponse> stats(RunStatsParams params);
public HttpResponseFor<RunStatsResponse> stats(RunStatsParams params, RequestOptions requestOptions);
public HttpResponseFor<RunStatsResponse> stats(RunStatsQueryParams runStatsQueryParams, RequestOptions requestOptions);
public HttpResponseFor<RunStatsResponse> stats(RunStatsQueryParams runStatsQueryParams);
```

若要解析返回模型，可调用响应对象的 [`parse()`](https://reference.langchain.com/java/langsmith/com/langchain/smith/core/http/HttpResponseFor/parse)；用完后关闭响应。
