---
title: "TraceService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/TraceService"
status: "translated"
qualifiedName: "langsmith.TraceService"
descriptionZh: "查询 LangSmith 追踪和追踪关联的运行记录。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/trace.go#L28"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type TraceService struct
```

## 说明

查询 LangSmith 追踪和追踪关联的运行记录。

通过客户端的 `Traces` 字段访问服务，或调用 [`NewTraceService`](https://reference.langchain.com/go/langsmith/NewTraceService) 创建独立服务。与客户端不同，独立服务不会自动读取环境变量，不应直接实例化。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到该服务所发请求的请求选项。

### `Streaming` {#member-Streaming-1}

[`*TraceStreamingService`](https://reference.langchain.com/go/langsmith/TraceStreamingService)：接收流式追踪查询结果的子服务。

## 方法

### [`ListRuns`](https://reference.langchain.com/go/langsmith/TraceService/ListRuns) {#member-ListRuns-0}

```go
func (r *TraceService) ListRuns(ctx context.Context, traceID string, params TraceListRunsParams, opts ...option.RequestOption) (res *TraceListRunsResponse, err error)
```

列出指定追踪在给定开始时间范围内的运行记录。

### [`Query`](https://reference.langchain.com/go/langsmith/TraceService/Query) {#member-Query-1}

```go
func (r *TraceService) Query(ctx context.Context, params TraceQueryParams, opts ...option.RequestOption) (res *pagination.ItemsCursorPostPagination[Trace], err error)
```

按页查找单个追踪项目中的追踪（根运行记录）。

### [`QueryAutoPaging`](https://reference.langchain.com/go/langsmith/TraceService/QueryAutoPaging) {#member-QueryAutoPaging-2}

```go
func (r *TraceService) QueryAutoPaging(ctx context.Context, params TraceQueryParams, opts ...option.RequestOption) *pagination.ItemsCursorPostPaginationAutoPager[Trace]
```

按条件查找单个追踪项目中的追踪，并自动翻页。
