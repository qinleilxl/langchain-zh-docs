---
title: "Update"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/FeedbackService/Update"
status: "translated"
qualifiedName: "langsmith.FeedbackService.Update"
descriptionZh: "用修改后的内容替换已有反馈。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L73"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *FeedbackService) Update(ctx context.Context, feedbackID string, body FeedbackUpdateParams, opts ...option.RequestOption) (res *FeedbackSchema, err error)
```

## 说明

用修改后的内容替换已有反馈。

通过 `feedbackID` 定位要替换的条目，使用 `body` 提供修改后的内容。成功时返回修改后的反馈。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `feedbackID` {#feedbackID}

`string`：要操作的反馈 ID。

### `body` {#body}

[`FeedbackUpdateParams`](https://reference.langchain.com/go/langsmith/FeedbackUpdateParams)：请求所用的参数结构。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
