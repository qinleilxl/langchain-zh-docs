---
title: 运行记录
kind: module
source: https://reference.langchain.com/java/langsmith/runs
status: translated
qualifiedName: langsmith.runs
descriptionZh: 运行记录（run）表示 LLM 应用的一次独立执行。它记录输入、输出、耗时等信息，便于观测应用行为和排查问题。
version: 0.1.0
sourceDate: 2026-11-14
licenseSource: https://github.com/langchain-ai/langsmith-java/blob/a0975b8cca3f944a3314ab7ca00f0f4bcfde7298/LICENSE
---

## 概览 {#section-overview}

运行记录（run）表示 LLM 应用的一次独立执行。它记录输入、输出、耗时等信息，便于观测应用行为和排查问题。

## 类 {#section-classes}

- [`Run`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/runs/Run)：运行记录的请求模型。
- [`RunQueryParams`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/runs/RunQueryParams)：用于查询运行记录的参数。
- [`RunQueryResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/runs/RunQueryResponse)：运行记录的查询响应。
- [`RunIngestBatchParams`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/runs/RunIngestBatchParams)：在一个 JSON 请求中批量写入运行记录的参数。
- [`RunIngestBatchResponse`](https://reference.langchain.com/java/langsmith/com/langchain/smith/models/runs/RunIngestBatchResponse)：批量写入的响应。

## 接口 {#section-interfaces}

- [`RunService`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/blocking/RunService)：同步访问运行记录服务。
- [`RunServiceAsync`](https://reference.langchain.com/java/langsmith/com/langchain/smith/services/async/RunServiceAsync)：异步访问运行记录服务。
