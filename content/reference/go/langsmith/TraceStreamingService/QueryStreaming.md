---
title: "QueryStreaming"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/TraceStreamingService/QueryStreaming"
status: "translated"
qualifiedName: "langsmith.TraceStreamingService.QueryStreaming"
descriptionZh: "以 SSE 事件流返回单个追踪项目的查询结果。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracestreaming.go#L61"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *TraceStreamingService) QueryStreaming(ctx context.Context, params TraceStreamingQueryParams, opts ...option.RequestOption) (stream *ssestream.Stream[shared.QueryPatchEvent])
```

## 说明

以 SSE 事件流返回单个追踪项目的查询结果。

每个条目包含该追踪的根运行记录。若请求选择了相关字段，还会在 `trace_aggregates` 中返回整个追踪的聚合指标，例如 `total_tokens`、`total_cost` 和 `first_token_time`，无需再按 `trace_id` 合并。

按 `start_time` 扫描追踪。默认从请求时间前 24 小时开始（`min_start_time`），到请求时刻为止（`max_start_time`）；可显式设置任一边界来调整范围。

支持用 `trace_filter` 或 `tree_filter` 筛选，用 `cursor` 翻页，并用 `selects` 选择返回字段。

`ai_search` 和 `sem_filter` 不能同时使用。完整 AI 搜索启用后，`ai_search` 会将自然语言转成过滤条件和时间范围，不能再与显式过滤表达式组合。未启用完整 AI 搜索时，`ai_search` 保留原有的仅语义匹配行为。要组合语义匹配和结构化过滤条件，请使用 `sem_filter`。

AI 搜索需要组织授权。需要语义匹配时，必须使用 `Accept: text/event-stream`，否则服务端返回 HTTP 406。将查询路由到 v1 后端的部署不支持 AI 搜索，调用会返回 HTTP 501。

自托管部署需要 LangSmith v0.16 或更新版本。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `params` {#params}

[`TraceStreamingQueryParams`](https://reference.langchain.com/go/langsmith/TraceStreamingQueryParams)：此操作的查询与请求参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。

## 返回值

返回 `shared.QueryPatchEvent` 事件流，可按事件增量消费查询结果。
