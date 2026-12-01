---
title: "Get"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/FeedbackService/Get"
status: "translated"
qualifiedName: "langsmith.FeedbackService.Get"
descriptionZh: "按 ID 获取一条反馈。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L61"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *FeedbackService) Get(ctx context.Context, feedbackID string, query FeedbackGetParams, opts ...option.RequestOption) (res *FeedbackSchema, err error)
```

## 说明

按 ID 获取一条反馈。

可按请求参数指定查询选项；成功时返回包含反馈键及反馈内容的 `FeedbackSchema`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `feedbackID` {#feedbackID}

`string`：要操作的反馈 ID。

### `query` {#query}

[`FeedbackGetParams`](https://reference.langchain.com/go/langsmith/FeedbackGetParams)：筛选、分页或其他 URL 查询参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
