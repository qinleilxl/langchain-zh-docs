---
title: "ListAutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/FeedbackService/ListAutoPaging"
status: "translated"
qualifiedName: "langsmith.FeedbackService.ListAutoPaging"
descriptionZh: "按查询参数自动分页遍历反馈。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L103"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *FeedbackService) ListAutoPaging(ctx context.Context, query FeedbackListParams, opts ...option.RequestOption) *pagination.OffsetPaginationTopLevelArrayAutoPager[FeedbackSchema]
```

## 说明

按查询参数自动分页遍历反馈。

该方法使用与 `List` 相同的筛选条件，返回可顺序遍历 `FeedbackSchema` 条目的自动分页迭代器。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `query` {#query}

[`FeedbackListParams`](https://reference.langchain.com/go/langsmith/FeedbackListParams)：筛选、分页或其他 URL 查询参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
