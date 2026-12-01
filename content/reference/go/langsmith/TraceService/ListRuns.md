---
title: "ListRuns"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/TraceService/ListRuns"
status: "translated"
qualifiedName: "langsmith.TraceService.ListRuns"
descriptionZh: "列出指定追踪在给定开始时间范围内的运行记录。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/trace.go#L47"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *TraceService) ListRuns(ctx context.Context, traceID string, params TraceListRunsParams, opts ...option.RequestOption) (res *TraceListRunsResponse, err error)
```

## 说明

列出指定追踪在给定开始时间范围内的运行记录。

可选用 `filter` 进一步筛选。可多次指定 `selects` 来选择响应字段。自托管部署需要 LangSmith v0.16 或更新版本。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `traceID` {#traceID}

`string`：要查询的追踪 ID。不能为空。

### `params` {#params}

[`TraceListRunsParams`](https://reference.langchain.com/go/langsmith/TraceListRunsParams)：查询时间范围、过滤条件和返回字段等参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
