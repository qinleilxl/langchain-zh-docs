---
title: "ListAutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/ListAutoPaging"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.ListAutoPaging"
descriptionZh: "自动翻页遍历工作区的在线评估器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L94"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) ListAutoPaging(ctx context.Context, query OnlineEvaluatorListParams, opts ...option.RequestOption) *pagination.OffsetPaginationOnlineEvaluatorsAutoPager[OnlineEvaluator]
```

## 说明

自动翻页遍历工作区的在线评估器。

在当前工作区列出评估器，可按类型、名称、标签、反馈键或资源 ID 筛选。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `query` {#query}

[`OnlineEvaluatorListParams`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorListParams)：筛选、分页或其他 URL 查询参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。

## 返回值

返回自动分页迭代器。
