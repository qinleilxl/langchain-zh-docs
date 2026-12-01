---
title: "List"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/FeedbackService/List"
status: "translated"
qualifiedName: "langsmith.FeedbackService.List"
descriptionZh: "按查询参数分页列出反馈。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L85"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *FeedbackService) List(ctx context.Context, query FeedbackListParams, opts ...option.RequestOption) (res *pagination.OffsetPaginationTopLevelArray[FeedbackSchema], err error)
```

## 说明

按查询参数分页列出反馈。

根据查询条件返回相匹配的反馈。结果按偏移量分页。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `query` {#query}

[`FeedbackListParams`](https://reference.langchain.com/go/langsmith/FeedbackListParams)：筛选、分页或其他 URL 查询参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
