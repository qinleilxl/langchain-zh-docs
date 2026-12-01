---
title: "TraceStreamingService"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/TraceStreamingService"
status: "translated"
qualifiedName: "langsmith.TraceStreamingService"
descriptionZh: "通过 SSE 查询 LangSmith 追踪。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracestreaming.go#L26"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type TraceStreamingService struct
```

## 说明

通过 SSE 查询 LangSmith 追踪。

通过 `client.Traces.Streaming` 访问，或用 [`NewTraceStreamingService`](https://reference.langchain.com/go/langsmith/NewTraceStreamingService) 创建服务。独立服务不会像客户端那样自动读取环境变量。

## 字段

### `Options` {#member-Options-0}

[`[]option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到该服务所发请求的请求选项。

## 方法

### [`QueryStreaming`](https://reference.langchain.com/go/langsmith/TraceStreamingService/QueryStreaming) {#member-QueryStreaming-0}

```go
func (r *TraceStreamingService) QueryStreaming(ctx context.Context, params TraceStreamingQueryParams, opts ...option.RequestOption) (stream *ssestream.Stream[shared.QueryPatchEvent])
```

以 SSE 事件流返回单个追踪项目的查询结果。

### [`QueryStreamingAutoPaging`](https://reference.langchain.com/go/langsmith/TraceStreamingService/QueryStreamingAutoPaging) {#member-QueryStreamingAutoPaging-1}

```go
func (r *TraceStreamingService) QueryStreamingAutoPaging(ctx context.Context, params TraceStreamingQueryParams, opts ...option.RequestOption) *ssestream.AutoPager[shared.QueryPatchEvent, Trace]
```

在流式分页结果中逐条遍历追踪。
