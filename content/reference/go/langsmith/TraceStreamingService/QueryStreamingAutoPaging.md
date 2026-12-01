---
title: "QueryStreamingAutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/TraceStreamingService/QueryStreamingAutoPaging"
status: "translated"
qualifiedName: "langsmith.TraceStreamingService.QueryStreamingAutoPaging"
descriptionZh: "在流式分页结果中逐条遍历追踪。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracestreaming.go#L78"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *TraceStreamingService) QueryStreamingAutoPaging(ctx context.Context, params TraceStreamingQueryParams, opts ...option.RequestOption) *ssestream.AutoPager[shared.QueryPatchEvent, Trace]
```

## 说明

在流式分页结果中逐条遍历追踪。

分页器读取流式数据中的 `/items`，并按 `/next_cursor` 提供的游标获取后续页，不必由调用方逐页启动查询。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `params` {#params}

[`TraceStreamingQueryParams`](https://reference.langchain.com/go/langsmith/TraceStreamingQueryParams)：此操作的查询与请求参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。

## 返回值

返回自动分页迭代器，每次产生一条 `Trace`。
