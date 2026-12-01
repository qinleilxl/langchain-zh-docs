---
title: "New"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/FeedbackService/New"
status: "translated"
qualifiedName: "langsmith.FeedbackService.New"
descriptionZh: "创建一条反馈记录。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/feedback.go#L53"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *FeedbackService) New(ctx context.Context, body FeedbackNewParams, opts ...option.RequestOption) (res *FeedbackSchema, err error)
```

## 说明

创建一条反馈记录。

`session_id` 指明反馈所属的追踪项目，通常必填。若使用 `address`，则通过已存在的智能体环境定位项目，无需再指定 `session_id`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `body` {#body}

[`FeedbackNewParams`](https://reference.langchain.com/go/langsmith/FeedbackNewParams)：反馈内容及与之关联的项目或智能体环境。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
