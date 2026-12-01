---
title: "Delete"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/FeedbackService/Delete"
status: "translated"
qualifiedName: "langsmith.FeedbackService.Delete"
descriptionZh: "按 ID 删除反馈条目。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L108"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *FeedbackService) Delete(ctx context.Context, feedbackID string, opts ...option.RequestOption) (res *FeedbackDeleteResponse, err error)
```

## 说明

按 ID 删除反馈条目。

成功时返回删除响应结构。如果未指定反馈 ID，SDK 会在发出请求前返回错误。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `feedbackID` {#feedbackID}

`string`：要操作的反馈 ID。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
